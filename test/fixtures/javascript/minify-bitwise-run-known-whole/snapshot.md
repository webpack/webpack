## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] string[11,14|12,13]="2" ;[14,15] name[16,23] .[23,24] name[24,27] ([27,28] ([30,31] string[31,34|32,33]="a" |[35,36] num[37,41]=1e+21 )[41,42] |[43,44] num[45,46] ,[46,47] true[49,53] |[54,55] num[56,60]=1e+21 |[61,62] name[63,66] ,[66,67] num[69,70] |[71,72] ([73,74] string[74,77|75,76]="a" |[78,79] num[80,84]=1e+21 )[84,85] ,[85,86] null[88,92] ^[93,94] num[95,99]=1e+21 ^[100,101] num[102,103] ,[103,104] string[106,109|107,108]="a" |[110,111] num[112,116]=1e+21 |[117,118] num[119,120] |[121,122] name[123,127] ,[127,128] name[130,134] |[135,136] num[137,141]=1e+21 |[142,143] num[144,145] )[146,147] ;[147,148] end=149
```

## parses: tree

```
Program[0,149] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,8] name="held"
      init: Literal[11,14] value="2" raw="\"2\""
  body[1]: ExpressionStatement[16,148]
    expression: CallExpression[16,147]
      callee: MemberExpression[16,27]
        object: Identifier[16,23] name="console"
        property: Identifier[24,27] name="log"
      arguments[0]: BinaryExpression[30,46] operator="|"
        left: BinaryExpression[31,41] operator="|"
          left: Literal[31,34] value="a" raw="\"a\""
          right: Literal[37,41] value=1e+21 raw="1e21"
        right: Literal[45,46] value=0 raw="0"
      arguments[1]: BinaryExpression[49,66] operator="|"
        left: BinaryExpression[49,60] operator="|"
          left: Literal[49,53] value=true raw="true"
          right: Literal[56,60] value=1e+21 raw="1e21"
        right: Identifier[63,66] name="NaN"
      arguments[2]: BinaryExpression[69,85] operator="|"
        left: Literal[69,70] value=1 raw="1"
        right: BinaryExpression[74,84] operator="|"
          left: Literal[74,77] value="a" raw="\"a\""
          right: Literal[80,84] value=1e+21 raw="1e21"
      arguments[3]: BinaryExpression[88,103] operator="^"
        left: BinaryExpression[88,99] operator="^"
          left: Literal[88,92] raw="null"
          right: Literal[95,99] value=1e+21 raw="1e21"
        right: Literal[102,103] value=3 raw="3"
      arguments[4]: BinaryExpression[106,127] operator="|"
        left: BinaryExpression[106,120] operator="|"
          left: BinaryExpression[106,116] operator="|"
            left: Literal[106,109] value="a" raw="\"a\""
            right: Literal[112,116] value=1e+21 raw="1e21"
          right: Literal[119,120] value=1 raw="1"
        right: Identifier[123,127] name="held"
      arguments[5]: BinaryExpression[130,145] operator="|"
        left: BinaryExpression[130,141] operator="|"
          left: Identifier[130,134] name="held"
          right: Literal[137,141] value=1e+21 raw="1e21"
        right: Literal[144,145] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var held = "2";
console.log(
  "a" | 1e21 | 0,
  true | 1e21 | NaN,
  1 | ("a" | 1e21),
  null ^ 1e21 ^ 3,
  "a" | 1e21 | 1 | held,
  held | 1e21 | 1
);
```

## prints {"mode":"minify"}: code

```
var held="2";console.log("a"|1e21|0,true|1e21|NaN,1|("a"|1e21),null^1e21^3,"a"|1e21|1|held,held|1e21|1);
```

## prints {"mode":"minify","compress":{}}: code

```
var held="2";console.log("a"|1e21|0,-559939583,1|"a"|1e21,-559939581,"a"|1e21|1|held,held|-559939583);
```

## prints {"mode":"copy"}: code

```
var held = "2";
console.log(
	("a" | 1e21) | 0,
	true | 1e21 | NaN,
	1 | ("a" | 1e21),
	null ^ 1e21 ^ 3,
	"a" | 1e21 | 1 | held,
	held | 1e21 | 1
);

```
