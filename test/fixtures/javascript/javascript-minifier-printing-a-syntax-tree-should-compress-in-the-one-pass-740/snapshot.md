## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,15|13,14]="a" .[15,16] name[16,27] ([27,28] num[28,29] )[29,30] ,[30,31] string[32,34|33,33]="" .[34,35] name[35,46] ([46,47] num[47,48] )[48,49] ,[49,50] string[51,55|52,54]="ab" .[55,56] name[56,67] ([67,68] num[68,69] )[69,70] )[70,71] ;[71,72] name[73,74] =[75,76] string[77,80|78,79]="a" .[80,81] name[81,92] ([92,93] num[93,94] )[94,95] .[95,96] name[96,97] +/-[98,99] +/-[100,101] string[101,104|102,103]="a" .[104,105] name[105,116] ([116,117] num[117,118] )[118,119] ;[119,120] name[121,122] =[123,124] new[125,128] ([129,130] string[130,133|131,132]="a" .[133,134] name[134,145] ([145,146] num[146,147] )[147,148] )[148,149] ([149,150] )[150,151] ;[151,152] name[153,154] =[155,156] string[157,160|158,159]="a" .[160,161] name[161,172] ([172,173] num[173,174] )[174,175] ?[176,177] num[178,179] :[180,181] num[182,183] ;[183,184] string[185,188|186,187]="a" .[188,189] name[189,200] ([200,201] num[201,202] )[202,203] ;[203,204] end=205
```

## parses: tree

```
Program[0,205] sourceType="module"
  body[0]: ExpressionStatement[0,72]
    expression: CallExpression[0,71]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[12,30]
        callee: MemberExpression[12,27]
          object: Literal[12,15] value="a" raw="\"a\""
          property: Identifier[16,27] name="codePointAt"
        arguments: Literal[28,29] value=1 raw="1"
      arguments[1]: CallExpression[32,49]
        callee: MemberExpression[32,46]
          object: Literal[32,34] raw="\"\""
          property: Identifier[35,46] name="codePointAt"
        arguments: Literal[47,48] value=0 raw="0"
      arguments[2]: CallExpression[51,70]
        callee: MemberExpression[51,67]
          object: Literal[51,55] value="ab" raw="\"ab\""
          property: Identifier[56,67] name="codePointAt"
        arguments: Literal[68,69] value=0 raw="0"
  body[1]: ExpressionStatement[73,120]
    expression: AssignmentExpression[73,119] operator="="
      left: Identifier[73,74] name="x"
      right: BinaryExpression[77,119] operator="+"
        left: MemberExpression[77,97]
          object: CallExpression[77,95]
            callee: MemberExpression[77,92]
              object: Literal[77,80] value="a" raw="\"a\""
              property: Identifier[81,92] name="codePointAt"
            arguments: Literal[93,94] value=2 raw="2"
          property: Identifier[96,97] name="y"
        right: UnaryExpression[100,119] prefix operator="-"
          argument: CallExpression[101,119]
            callee: MemberExpression[101,116]
              object: Literal[101,104] value="a" raw="\"a\""
              property: Identifier[105,116] name="codePointAt"
            arguments: Literal[117,118] value=1 raw="1"
  body[2]: ExpressionStatement[121,152]
    expression: AssignmentExpression[121,151] operator="="
      left: Identifier[121,122] name="y"
      right: NewExpression[125,151]
        callee: CallExpression[130,148]
          callee: MemberExpression[130,145]
            object: Literal[130,133] value="a" raw="\"a\""
            property: Identifier[134,145] name="codePointAt"
          arguments: Literal[146,147] value=1 raw="1"
  body[3]: ExpressionStatement[153,184]
    expression: AssignmentExpression[153,183] operator="="
      left: Identifier[153,154] name="z"
      right: ConditionalExpression[157,183]
        test: CallExpression[157,175]
          callee: MemberExpression[157,172]
            object: Literal[157,160] value="a" raw="\"a\""
            property: Identifier[161,172] name="codePointAt"
          arguments: Literal[173,174] value=9 raw="9"
        consequent: Literal[178,179] value=1 raw="1"
        alternate: Literal[182,183] value=2 raw="2"
  body[4]: ExpressionStatement[185,204]
    expression: CallExpression[185,203]
      callee: MemberExpression[185,200]
        object: Literal[185,188] value="a" raw="\"a\""
        property: Identifier[189,200] name="codePointAt"
      arguments: Literal[201,202] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log("a".codePointAt(1), "".codePointAt(0), "ab".codePointAt(0));
x = "a".codePointAt(2).y + -"a".codePointAt(1);
y = new ("a".codePointAt(1))();
z = "a".codePointAt(9) ? 1 : 2;
"a".codePointAt(1);
```

## prints {"mode":"minify"}: code

```
console.log("a".codePointAt(1),"".codePointAt(0),"ab".codePointAt(0));x="a".codePointAt(2).y+-"a".codePointAt(1);y=new("a".codePointAt(1));z="a".codePointAt(9)?1:2;"a".codePointAt(1);
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2026},"mangle":{"toplevel":false}}: code

```
console.log(void 0,void 0,97),x=(void 0).y+NaN,y=new(void 0),z=void 0?1:2;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
console.log("a".codePointAt(1),"".codePointAt(0),"ab".codePointAt(0)),x="a".codePointAt(2).y+-"a".codePointAt(1),y=new("a".codePointAt(1)),z="a".codePointAt(9)?1:2,"a".codePointAt(1);
```

## prints {"mode":"copy"}: code

```
console.log("a".codePointAt(1), "".codePointAt(0), "ab".codePointAt(0));
x = "a".codePointAt(2).y + -"a".codePointAt(1);
y = new ("a".codePointAt(1))();
z = "a".codePointAt(9) ? 1 : 2;
"a".codePointAt(1);

```
