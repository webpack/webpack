## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] new[15,18] name[19,34] ([34,35] new[38,41] name[42,54] ([54,55] )[55,56] .[61,62] name[62,72] ([72,73] name[73,86] .[86,87] name[87,96] )[96,97] .[102,103] name[103,118] ([118,119] name[119,125] .[125,126] name[126,131] ([131,132] num[132,134] ,[134,135] num[136,137] )[137,138] )[138,139] .[144,145] name[145,153] ([153,154] )[154,155] ,[155,156] )[157,158] ;[158,159] const[161,166] name[167,174] =[175,176] new[177,180] name[181,196] ([196,197] new[200,203] name[204,209] .[209,210] name[210,222] ([222,223] )[223,224] .[229,230] name[230,240] ([240,241] name[241,254] .[254,255] name[255,264] )[264,265] .[270,271] name[271,286] ([286,287] name[287,293] .[293,294] name[294,299] ([299,300] num[300,302] ,[302,303] num[304,305] )[305,306] )[306,307] .[312,313] name[313,321] ([321,322] )[322,323] ,[323,324] )[325,326] ;[326,327] end=328
```

## parses: tree

```
Program[0,328] sourceType="module"
  body[0]: VariableDeclaration[0,159] kind="const"
    declarations: VariableDeclarator[6,158]
      id: Identifier[6,12] name="writer"
      init: NewExpression[15,158]
        callee: Identifier[19,34] name="BufferStackItem"
        arguments: CallExpression[38,155]
          callee: MemberExpression[38,153]
            object: CallExpression[38,139]
              callee: MemberExpression[38,118]
                object: CallExpression[38,97]
                  callee: MemberExpression[38,72]
                    object: NewExpression[38,56]
                      callee: Identifier[42,54] name="BinaryWriter"
                    property: Identifier[62,72] name="writeUInt8"
                  arguments: MemberExpression[73,96]
                    object: Identifier[73,86] name="StackItemType"
                    property: Identifier[87,96] name="ByteArray"
                property: Identifier[103,118] name="writeVarBytesLE"
              arguments: CallExpression[119,138]
                callee: MemberExpression[119,131]
                  object: Identifier[119,125] name="Buffer"
                  property: Identifier[126,131] name="alloc"
                arguments[0]: Literal[132,134] value=10 raw="10"
                arguments[1]: Literal[136,137] value=1 raw="1"
            property: Identifier[145,153] name="toBuffer"
  body[1]: VariableDeclaration[161,327] kind="const"
    declarations: VariableDeclarator[167,326]
      id: Identifier[167,174] name="writer2"
      init: NewExpression[177,326]
        callee: Identifier[181,196] name="BufferStackItem"
        arguments: CallExpression[200,323]
          callee: MemberExpression[200,321]
            object: CallExpression[200,307]
              callee: MemberExpression[200,286]
                object: CallExpression[200,265]
                  callee: MemberExpression[200,240]
                    object: NewExpression[200,224]
                      callee: MemberExpression[204,222]
                        object: Identifier[204,209] name="Extra"
                        property: Identifier[210,222] name="BinaryWriter"
                    property: Identifier[230,240] name="writeUInt8"
                  arguments: MemberExpression[241,264]
                    object: Identifier[241,254] name="StackItemType"
                    property: Identifier[255,264] name="ByteArray"
                property: Identifier[271,286] name="writeVarBytesLE"
              arguments: CallExpression[287,306]
                callee: MemberExpression[287,299]
                  object: Identifier[287,293] name="Buffer"
                  property: Identifier[294,299] name="alloc"
                arguments[0]: Literal[300,302] value=10 raw="10"
                arguments[1]: Literal[304,305] value=1 raw="1"
            property: Identifier[313,321] name="toBuffer"
```

## prints {"mode":"beautify"}: code

```
const writer =
  new BufferStackItem(
    (new BinaryWriter()).writeUInt8(StackItemType.ByteArray).writeVarBytesLE(
      Buffer.alloc(10, 1)
    )
      .toBuffer()
  );

const writer2 =
  new BufferStackItem(
    (new Extra.BinaryWriter()).writeUInt8(StackItemType.ByteArray)
      .writeVarBytesLE(Buffer.alloc(10, 1))
      .toBuffer()
  );
```

## prints {"mode":"minify"}: code

```
const writer=new BufferStackItem((new BinaryWriter).writeUInt8(StackItemType.ByteArray).writeVarBytesLE(Buffer.alloc(10,1)).toBuffer());const writer2=new BufferStackItem((new Extra.BinaryWriter).writeUInt8(StackItemType.ByteArray).writeVarBytesLE(Buffer.alloc(10,1)).toBuffer());
```

## prints {"mode":"copy"}: code

```
const writer = new BufferStackItem(
  new BinaryWriter()
    .writeUInt8(StackItemType.ByteArray)
    .writeVarBytesLE(Buffer.alloc(10, 1))
    .toBuffer(),
);

const writer2 = new BufferStackItem(
  new Extra.BinaryWriter()
    .writeUInt8(StackItemType.ByteArray)
    .writeVarBytesLE(Buffer.alloc(10, 1))
    .toBuffer(),
);

```
