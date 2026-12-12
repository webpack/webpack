## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[11,12] =[13,14] {[15,16] name[17,18] :[18,19] num[20,21] }[22,23] ;[23,24] function[25,33] name[34,35] ([35,36] )[36,37] {[38,39] name[41,48] .[48,49] name[49,52] ([52,53] string[53,56|54,55]="a" )[56,57] ;[57,58] }[59,60] ([61,62] name[62,63] ([63,64] )[64,65] ,[65,66] name[67,68] )[68,69] ?[70,71] name[72,79] .[79,80] name[80,83] ([83,84] num[84,85] )[85,86] :[87,88] name[89,96] .[96,97] name[97,100] ([100,101] num[101,102] )[102,103] ;[103,104] ([105,106] name[106,107] ([107,108] )[108,109] ,[109,110] name[111,112] .[112,113] name[113,114] )[114,115] +/-[116,117] name[118,119] ?[120,121] name[122,129] .[129,130] name[130,133] ([133,134] num[134,135] )[135,136] :[137,138] name[139,146] .[146,147] name[147,150] ([150,151] num[151,152] )[152,153] ;[153,154] ([155,156] ([156,157] name[157,158] ([158,159] )[159,160] ,[160,161] name[162,163] )[163,164] ?[165,166] name[167,168] :[169,170] null[171,175] )[175,176] ?[177,178] name[179,186] .[186,187] name[187,190] ([190,191] num[191,192] )[192,193] :[194,195] name[196,203] .[203,204] name[204,207] ([207,208] num[208,209] )[209,210] ;[210,211] end=212
```

## parses: tree

```
Program[0,212] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="b"
      init: Literal[8,9] value=1 raw="1"
    declarations[1]: VariableDeclarator[11,23]
      id: Identifier[11,12] name="o"
      init: ObjectExpression[15,23]
        properties: Property[17,21] kind="init"
          key: Identifier[17,18] name="c"
          value: Literal[20,21] value=0 raw="0"
  body[1]: FunctionDeclaration[25,60]
    id: Identifier[34,35] name="a"
    body: BlockStatement[38,60]
      body: ExpressionStatement[41,58]
        expression: CallExpression[41,57]
          callee: MemberExpression[41,52]
            object: Identifier[41,48] name="console"
            property: Identifier[49,52] name="log"
          arguments: Literal[53,56] value="a" raw="\"a\""
  body[2]: ExpressionStatement[61,104]
    expression: ConditionalExpression[61,103]
      test: SequenceExpression[62,68]
        expressions[0]: CallExpression[62,65]
          callee: Identifier[62,63] name="a"
        expressions[1]: Identifier[67,68] name="b"
      consequent: CallExpression[72,86]
        callee: MemberExpression[72,83]
          object: Identifier[72,79] name="console"
          property: Identifier[80,83] name="log"
        arguments: Literal[84,85] value=1 raw="1"
      alternate: CallExpression[89,103]
        callee: MemberExpression[89,100]
          object: Identifier[89,96] name="console"
          property: Identifier[97,100] name="log"
        arguments: Literal[101,102] value=2 raw="2"
  body[3]: ExpressionStatement[105,154]
    expression: ConditionalExpression[105,153]
      test: BinaryExpression[105,119] operator="+"
        left: SequenceExpression[106,114]
          expressions[0]: CallExpression[106,109]
            callee: Identifier[106,107] name="a"
          expressions[1]: MemberExpression[111,114]
            object: Identifier[111,112] name="o"
            property: Identifier[113,114] name="c"
        right: Identifier[118,119] name="b"
      consequent: CallExpression[122,136]
        callee: MemberExpression[122,133]
          object: Identifier[122,129] name="console"
          property: Identifier[130,133] name="log"
        arguments: Literal[134,135] value=3 raw="3"
      alternate: CallExpression[139,153]
        callee: MemberExpression[139,150]
          object: Identifier[139,146] name="console"
          property: Identifier[147,150] name="log"
        arguments: Literal[151,152] value=4 raw="4"
  body[4]: ExpressionStatement[155,211]
    expression: ConditionalExpression[155,210]
      test: ConditionalExpression[156,175]
        test: SequenceExpression[157,163]
          expressions[0]: CallExpression[157,160]
            callee: Identifier[157,158] name="a"
          expressions[1]: Identifier[162,163] name="b"
        consequent: Identifier[167,168] name="o"
        alternate: Literal[171,175] raw="null"
      consequent: CallExpression[179,193]
        callee: MemberExpression[179,190]
          object: Identifier[179,186] name="console"
          property: Identifier[187,190] name="log"
        arguments: Literal[191,192] value=5 raw="5"
      alternate: CallExpression[196,210]
        callee: MemberExpression[196,207]
          object: Identifier[196,203] name="console"
          property: Identifier[204,207] name="log"
        arguments: Literal[208,209] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
var b = 1, o = { c: 0 };
function a() {
  console.log("a");
}
(a(), b) ? console.log(1) : console.log(2);
(a(), o.c) + b ? console.log(3) : console.log(4);
((a(), b) ? o : null) ? console.log(5) : console.log(6);
```

## prints {"mode":"minify"}: code

```
var b=1,o={c:0};function a(){console.log("a")}(a(),b)?console.log(1):console.log(2);(a(),o.c)+b?console.log(3):console.log(4);((a(),b)?o:null)?console.log(5):console.log(6);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
var b=1,o={c:0};function a(){console.log("a")}a(),b?console.log(1):console.log(2),a(),o.c+b?console.log(3):console.log(4),(a(),b)&&o?console.log(5):console.log(6);
```

## prints {"mode":"copy"}: code

```
var b = 1, o = { c: 0 };
function a() {
	console.log("a");
}
(a(), b) ? console.log(1) : console.log(2);
(a(), o.c) + b ? console.log(3) : console.log(4);
((a(), b) ? o : null) ? console.log(5) : console.log(6);

```
