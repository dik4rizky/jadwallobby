-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations

CREATE TABLE `agenda` (
	`id_agenda` bigint AUTO_INCREMENT NOT NULL,
	`nama` varchar(100) NOT NULL,
	`deskripsi` varchar(500),
	`waktu_mulai` timestamp NOT NULL,
	CONSTRAINT `agenda_id_agenda` PRIMARY KEY(`id_agenda`)
);
--> statement-breakpoint
CREATE TABLE `dosen` (
	`kode_dosen` varchar(8) NOT NULL,
	`nama_dosen` varchar(75) NOT NULL,
	CONSTRAINT `dosen_kode_dosen` PRIMARY KEY(`kode_dosen`)
);
--> statement-breakpoint
CREATE TABLE `hari` (
	`kode_hari` tinyint NOT NULL,
	`nama_hari` varchar(12) NOT NULL,
	CONSTRAINT `hari_kode_hari` PRIMARY KEY(`kode_hari`)
);
--> statement-breakpoint
CREATE TABLE `jadwal` (
	`id_jadwal` bigint AUTO_INCREMENT NOT NULL,
	`kode_kelas` varchar(8) NOT NULL,
	`kode_ruang` varchar(8),
	`kode_mk` varchar(20) NOT NULL,
	`kode_dosen` varchar(8),
	`kode_hari` tinyint,
	`jp_mulai` tinyint,
	`jp_selesai` tinyint,
	`keterangan` varchar(250),
	CONSTRAINT `jadwal_id_jadwal` PRIMARY KEY(`id_jadwal`)
);
--> statement-breakpoint
CREATE TABLE `jam_pelajaran` (
	`kode_jp` tinyint NOT NULL,
	`jam_mulai` time NOT NULL,
	`jam_selesai` time NOT NULL,
	CONSTRAINT `jam_pelajaran_kode_jp` PRIMARY KEY(`kode_jp`),
	CONSTRAINT `kode_jp_unique` UNIQUE(`kode_jp`)
);
--> statement-breakpoint
CREATE TABLE `kelas` (
	`kode_kelas` varchar(8) NOT NULL,
	`nama_kelas` varchar(50) NOT NULL,
	`kode_prodi` varchar(8) NOT NULL,
	CONSTRAINT `kelas_kode_kelas` PRIMARY KEY(`kode_kelas`)
);
--> statement-breakpoint
CREATE TABLE `mata_kuliah` (
	`kode_mk` varchar(20) NOT NULL,
	`nama_mk` varchar(50) NOT NULL,
	CONSTRAINT `mata_kuliah_kode_mk` PRIMARY KEY(`kode_mk`)
);
--> statement-breakpoint
CREATE TABLE `prodi` (
	`kode_prodi` varchar(8) NOT NULL,
	`nama_prodi` varchar(50) NOT NULL,
	CONSTRAINT `prodi_kode_prodi` PRIMARY KEY(`kode_prodi`)
);
--> statement-breakpoint
CREATE TABLE `ruang` (
	`kode_ruang` varchar(8) NOT NULL,
	`nama_ruang` varchar(50) NOT NULL,
	`kapasitas` smallint NOT NULL,
	CONSTRAINT `ruang_kode_ruang` PRIMARY KEY(`kode_ruang`)
);
--> statement-breakpoint
ALTER TABLE `jadwal` ADD CONSTRAINT `fk_jadwal_dosen` FOREIGN KEY (`kode_dosen`) REFERENCES `dosen`(`kode_dosen`) ON DELETE set null ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE `jadwal` ADD CONSTRAINT `fk_jadwal_hari` FOREIGN KEY (`kode_hari`) REFERENCES `hari`(`kode_hari`) ON DELETE set null ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE `jadwal` ADD CONSTRAINT `fk_jadwal_jam_mulai` FOREIGN KEY (`jp_mulai`) REFERENCES `jam_pelajaran`(`kode_jp`) ON DELETE set null ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE `jadwal` ADD CONSTRAINT `fk_jadwal_jam_selesai` FOREIGN KEY (`jp_selesai`) REFERENCES `jam_pelajaran`(`kode_jp`) ON DELETE set null ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE `jadwal` ADD CONSTRAINT `fk_jadwal_kelas` FOREIGN KEY (`kode_kelas`) REFERENCES `kelas`(`kode_kelas`) ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE `jadwal` ADD CONSTRAINT `fk_jadwal_mk` FOREIGN KEY (`kode_mk`) REFERENCES `mata_kuliah`(`kode_mk`) ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE `jadwal` ADD CONSTRAINT `fk_jadwal_ruang` FOREIGN KEY (`kode_ruang`) REFERENCES `ruang`(`kode_ruang`) ON DELETE set null ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE `kelas` ADD CONSTRAINT `fk_kelas_1` FOREIGN KEY (`kode_prodi`) REFERENCES `prodi`(`kode_prodi`) ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE `kelas` ADD CONSTRAINT `kelas_kode_prodi_prodi_kode_prodi_fk` FOREIGN KEY (`kode_prodi`) REFERENCES `prodi`(`kode_prodi`) ON DELETE restrict ON UPDATE cascade;
