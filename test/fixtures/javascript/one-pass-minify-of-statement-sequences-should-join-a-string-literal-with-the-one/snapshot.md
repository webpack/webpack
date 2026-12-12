## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ,[7,8] name[8,9] =[9,10] {[10,11] name[11,18] ([18,19] )[19,20] {[20,21] return[21,27] num[28,29] }[29,30] }[30,31] ;[31,32] name[32,39] .[39,40] name[40,43] ([43,44] string[44,47|45,46]="a" +/-[47,48] ([48,49] string[49,52|50,51]="b" +/-[52,53] name[53,54] )[54,55] ,[55,56] string[56,59|57,58]="a" +/-[59,60] ([60,61] string[61,64|62,63]="b" +/-[64,65] name[65,66] +/-[66,67] string[67,70|68,69]="c" )[70,71] ,[71,72] string[72,75|73,74]="a" +/-[75,76] ([76,77] string[77,80|78,79]="b" +/-[80,81] name[81,82] )[82,83] ,[83,84] string[84,87|85,86]="a" +/-[87,88] ([88,89] name[89,90] +/-[90,91] string[91,94|92,93]="b" )[94,95] ,[95,96] string[96,99|97,98]="a" +/-[99,100] ([100,101] num[101,102] +/-[102,103] name[103,104] )[104,105] ,[105,106] num[106,107] +/-[107,108] ([108,109] string[109,112|110,111]="b" +/-[112,113] name[113,114] )[114,115] ,[115,116] string[116,119|117,118]="a" +/-[119,120] ([120,121] string[121,124|122,123]="b" +/-[124,125] +/-[126,127] name[127,128] )[128,129] )[129,130] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="var"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,5] name="x"
      init: Literal[6,7] value=1 raw="1"
    declarations[1]: VariableDeclarator[8,31]
      id: Identifier[8,9] name="o"
      init: ObjectExpression[10,31]
        properties: Property[11,30] method kind="init"
          key: Identifier[11,18] name="valueOf"
          value: FunctionExpression[18,30]
            body: BlockStatement[20,30]
              body: ReturnStatement[21,29]
                argument: Literal[28,29] value=2 raw="2"
  body[1]: ExpressionStatement[32,130]
    expression: CallExpression[32,130]
      callee: MemberExpression[32,43]
        object: Identifier[32,39] name="console"
        property: Identifier[40,43] name="log"
      arguments[0]: BinaryExpression[44,55] operator="+"
        left: Literal[44,47] value="a" raw="\"a\""
        right: BinaryExpression[49,54] operator="+"
          left: Literal[49,52] value="b" raw="\"b\""
          right: Identifier[53,54] name="x"
      arguments[1]: BinaryExpression[56,71] operator="+"
        left: Literal[56,59] value="a" raw="\"a\""
        right: BinaryExpression[61,70] operator="+"
          left: BinaryExpression[61,66] operator="+"
            left: Literal[61,64] value="b" raw="\"b\""
            right: Identifier[65,66] name="x"
          right: Literal[67,70] value="c" raw="\"c\""
      arguments[2]: BinaryExpression[72,83] operator="+"
        left: Literal[72,75] value="a" raw="\"a\""
        right: BinaryExpression[77,82] operator="+"
          left: Literal[77,80] value="b" raw="\"b\""
          right: Identifier[81,82] name="o"
      arguments[3]: BinaryExpression[84,95] operator="+"
        left: Literal[84,87] value="a" raw="\"a\""
        right: BinaryExpression[89,94] operator="+"
          left: Identifier[89,90] name="x"
          right: Literal[91,94] value="b" raw="\"b\""
      arguments[4]: BinaryExpression[96,105] operator="+"
        left: Literal[96,99] value="a" raw="\"a\""
        right: BinaryExpression[101,104] operator="+"
          left: Literal[101,102] value=1 raw="1"
          right: Identifier[103,104] name="x"
      arguments[5]: BinaryExpression[106,115] operator="+"
        left: Literal[106,107] value=1 raw="1"
        right: BinaryExpression[109,114] operator="+"
          left: Literal[109,112] value="b" raw="\"b\""
          right: Identifier[113,114] name="x"
      arguments[6]: BinaryExpression[116,129] operator="+"
        left: Literal[116,119] value="a" raw="\"a\""
        right: BinaryExpression[121,128] operator="+"
          left: Literal[121,124] value="b" raw="\"b\""
          right: UnaryExpression[126,128] prefix operator="+"
            argument: Identifier[127,128] name="x"
```

## prints {"mode":"beautify"}: code

```
var x = 1,
o =
  {
    valueOf() {
      return 2;
    }
  };
console.log(
  "a" + ("b" + x),
  "a" + ("b" + x + "c"),
  "a" + ("b" + o),
  "a" + (x + "b"),
  "a" + (1 + x),
  1 + ("b" + x),
  "a" + ("b" + +x)
);
```

## prints {"mode":"minify"}: code

```
var x=1,o={valueOf(){return 2}};console.log("a"+("b"+x),"a"+("b"+x+"c"),"a"+("b"+o),"a"+(x+"b"),"a"+(1+x),1+("b"+x),"a"+("b"+ +x));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=1,o={valueOf:()=>2};console.log("ab"+x,"a"+"b"+x+"c","ab"+o,"a"+(x+"b"),"a"+(1+x),1+("b"+x),"ab"+ +x);
```

## prints {"mode":"copy"}: code

```
var x=1,o={valueOf(){return 2}};console.log("a"+("b"+x),"a"+("b"+x+"c"),"a"+("b"+o),"a"+(x+"b"),"a"+(1+x),1+("b"+x),"a"+("b"+ +x))
```
