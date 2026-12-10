import {Column,DataType,Model, Table}from "sequelize-typescript";

@Table({tableName:"products", timestamps:true})
export class Product extends Model{
    @Column({
        type:DataType.INTEGER,
        primaryKey:true,
        autoIncrement:true,
    })
    declare id:number;

    @Column({type:DataType.STRING, allowNull:false})
    declare name:string;

    @Column({type:DataType.TEXT, allowNull:true})
     declare description:string|null;


      @Column({type:DataType.INTEGER, allowNull:false})
    declare price:number;

     @Column({type:DataType.BOOLEAN, allowNull:false})
    declare inStock:boolean;
}