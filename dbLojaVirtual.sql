-- apagando banco de dados
drop database dbLojaVirtual;

-- criando o banco de dados
create database dbLojaVirtual;

-- acessando o banco de dados criado
use dbLojaVirtual;

create table tbClientes(
codCli int not null auto_increment,
nome varchar(100),
cpf char(14) unique,
email varchar(100),
telCel char(10),
primary key(codCli)
);

-- insert into tbClientes(nome,cpf,email,telCel)values(?,?,?,?);
-- update tbClientes set nome = ?, cpf = ?, email = ?, telCel = ? where codCli = ?
-- delete from tbClientes where codCli = ?


select * from tbClientes where nome like '%n%';

select * from tbClientes;

select * from tbClientes where codCli = 1;