## tokenizes: tokens

```
name[0,4] =[5,6] name[7,17] ??[18,20] [[21,22] string[22,27|23,26]="foo" ,[27,28] string[29,34|30,33]="bar" ,[34,35] string[36,41|37,40]="bar" ][41,42] ??[43,45] [[46,47] string[47,52|48,51]="foo" ,[52,53] string[54,59|55,58]="bar" ,[59,60] string[61,66|62,65]="bar" ,[66,67] string[68,113|69,112]="veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey" ][113,114] ;[114,115] const[117,122] name[123,124] =[125,126] name[127,137] ??[138,140] [[141,142] string[142,147|143,146]="foo" ,[147,148] string[149,154|150,153]="bar" ,[154,155] string[156,161|157,160]="bar" ][161,162] ??[163,165] [[166,167] string[167,172|168,171]="foo" ,[172,173] string[174,179|175,178]="bar" ,[179,180] string[181,186|182,185]="bar" ,[186,187] string[188,233|189,232]="veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey" ][233,234] ;[234,235] const[237,242] name[243,244] =[245,246] name[247,257] ??[258,260] {[261,262] name[263,264] :[264,265] num[266,267] ,[267,268] name[269,270] :[270,271] num[272,273] }[274,275] ??[276,278] {[279,280] name[281,282] :[282,283] num[284,285] ,[285,286] name[287,288] :[288,289] num[290,291] ,[291,292] name[293,294] :[294,295] num[296,297] ,[297,298] name[299,342] :[342,343] true[344,348] }[349,350] ;[350,351] end=352
```

## parses: tree

```
Program[0,352] sourceType="module"
  body[0]: ExpressionStatement[0,115]
    expression: AssignmentExpression[0,114] operator="="
      left: Identifier[0,4] name="$var"
      right: LogicalExpression[7,114] operator="??"
        left: LogicalExpression[7,42] operator="??"
          left: Identifier[7,17] name="$abilities"
          right: ArrayExpression[21,42]
            elements[0]: Literal[22,27] value="foo" raw="\"foo\""
            elements[1]: Literal[29,34] value="bar" raw="\"bar\""
            elements[2]: Literal[36,41] value="bar" raw="\"bar\""
        right: ArrayExpression[46,114]
          elements[0]: Literal[47,52] value="foo" raw="\"foo\""
          elements[1]: Literal[54,59] value="bar" raw="\"bar\""
          elements[2]: Literal[61,66] value="bar" raw="\"bar\""
          elements[3]: Literal[68,113] value="veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey" raw="\"veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey\""
  body[1]: VariableDeclaration[117,235] kind="const"
    declarations: VariableDeclarator[123,234]
      id: Identifier[123,124] name="x"
      init: LogicalExpression[127,234] operator="??"
        left: LogicalExpression[127,162] operator="??"
          left: Identifier[127,137] name="$abilities"
          right: ArrayExpression[141,162]
            elements[0]: Literal[142,147] value="foo" raw="\"foo\""
            elements[1]: Literal[149,154] value="bar" raw="\"bar\""
            elements[2]: Literal[156,161] value="bar" raw="\"bar\""
        right: ArrayExpression[166,234]
          elements[0]: Literal[167,172] value="foo" raw="\"foo\""
          elements[1]: Literal[174,179] value="bar" raw="\"bar\""
          elements[2]: Literal[181,186] value="bar" raw="\"bar\""
          elements[3]: Literal[188,233] value="veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey" raw="\"veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey\""
  body[2]: VariableDeclaration[237,351] kind="const"
    declarations: VariableDeclarator[243,350]
      id: Identifier[243,244] name="y"
      init: LogicalExpression[247,350] operator="??"
        left: LogicalExpression[247,275] operator="??"
          left: Identifier[247,257] name="$abilities"
          right: ObjectExpression[261,275]
            properties[0]: Property[263,267] kind="init"
              key: Identifier[263,264] name="a"
              value: Literal[266,267] value=1 raw="1"
            properties[1]: Property[269,273] kind="init"
              key: Identifier[269,270] name="b"
              value: Literal[272,273] value=2 raw="2"
        right: ObjectExpression[279,350]
          properties[0]: Property[281,285] kind="init"
            key: Identifier[281,282] name="a"
            value: Literal[284,285] value=1 raw="1"
          properties[1]: Property[287,291] kind="init"
            key: Identifier[287,288] name="b"
            value: Literal[290,291] value=2 raw="2"
          properties[2]: Property[293,297] kind="init"
            key: Identifier[293,294] name="c"
            value: Literal[296,297] value=3 raw="3"
          properties[3]: Property[299,348] kind="init"
            key: Identifier[299,342] name="veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey"
            value: Literal[344,348] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
$var =
  $abilities ?? ["foo", "bar", "bar"] ??
  ["foo", "bar", "bar", "veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey"];

const x =
  $abilities ?? ["foo", "bar", "bar"] ??
  ["foo", "bar", "bar", "veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey"];

const y =
  $abilities ?? { a: 1, b: 2 } ??
  { a: 1, b: 2, c: 3, veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey: true };
```

## prints {"mode":"minify"}: code

```
$var=$abilities??["foo","bar","bar"]??["foo","bar","bar","veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey"];const x=$abilities??["foo","bar","bar"]??["foo","bar","bar","veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey"];const y=$abilities??{a:1,b:2}??{a:1,b:2,c:3,veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey:true};
```

## prints {"mode":"copy"}: code

```
$var = $abilities ?? ["foo", "bar", "bar"] ?? ["foo", "bar", "bar", "veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey"];

const x = $abilities ?? ["foo", "bar", "bar"] ?? ["foo", "bar", "bar", "veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey"];

const y = $abilities ?? { a: 1, b: 2 } ?? { a: 1, b: 2, c: 3, veryVeryVeryVeryVeryVeryVeryVeryVeryLongKey: true };

```
