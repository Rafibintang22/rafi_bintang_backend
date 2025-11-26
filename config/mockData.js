/**
 * Seed untuk mockup data
 */
async function seedMockData(models) {
    const { Unit, RuangMeeting, JenisKonsumsi, Meeting } = models;

    if (!Unit || !RuangMeeting || !JenisKonsumsi || !Meeting) {
        return;
    }

    // Seed Units
    let units = await Unit.findAll();
    if (!units.length) {
        units = await Unit.bulkCreate(
            [{ nama_unit: "Unit Operasional" }, { nama_unit: "Unit Administrasi" }],
            { returning: true }
        );
    }

    // Seed Ruang Meeting
    let rooms = await RuangMeeting.findAll();
    if (!rooms.length && units.length) {
        rooms = await RuangMeeting.bulkCreate(
            [
                {
                    nama_ruangan: "Ruang Merapi",
                    kapasitas: 20,
                    unitId: units[0].id,
                },
                {
                    nama_ruangan: "Ruang Borobudur",
                    kapasitas: 12,
                    unitId: units[1] ? units[1].id : units[0].id,
                },
            ],
            { returning: true }
        );
    }

    // Seed Jenis Konsumsi
    let konsumsiList = await JenisKonsumsi.findAll();
    if (!konsumsiList.length) {
        konsumsiList = await JenisKonsumsi.bulkCreate(
            [
                { nama_konsumsi: "Snack Siang" },
                { nama_konsumsi: "Makan Siang" },
                { nama_konsumsi: "Snack Sore" },
            ],
            { returning: true }
        );
    }

    // Seed Meeting + pivot
    const meetingCount = await Meeting.count();
    if (!meetingCount && rooms.length && konsumsiList.length) {
        const meeting = await Meeting.create({
            unitId: rooms[0].unitId,
            ruangMeetingId: rooms[0].id,
            tanggalRapat: new Date().toISOString().split("T")[0],
            waktuMulai: "09:00",
            waktuSelesai: "10:30",
            jumlahPeserta: 10,
            nominalKonsumsi: 1500000,
        });

        await meeting.setKonsumsiList(konsumsiList.map((k) => k.id));
    }
}

module.exports = seedMockData;
