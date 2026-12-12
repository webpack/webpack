## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,23] ([23,24] name[24,25] )[25,26] {[27,28] name[29,30] ++/--[30,32] ;[32,33] return[34,40] name[41,42] ;[42,43] }[44,45] ([46,47] name[47,50] ([50,51] `[51,52] template[52,53] `[53,54] )[54,55] ,[55,56] !/~[57,58] name[58,59] )[59,60] ?[61,62] name[63,70] .[70,71] name[71,74] ([74,75] string[75,78|76,77]="a" ,[78,79] name[80,81] )[81,82] :[83,84] name[85,92] .[92,93] name[93,96] ([96,97] string[97,100|98,99]="b" ,[100,101] name[102,103] )[103,104] ;[104,105] ([106,107] name[107,110] ([110,111] regexp[111,114|112,113]=/,/ )[114,115] ,[115,116] !/~[117,118] name[118,119] )[119,120] ?[121,122] name[123,130] .[130,131] name[131,134] ([134,135] string[135,138|136,137]="c" ,[138,139] name[140,141] )[141,142] :[143,144] name[145,152] .[152,153] name[153,156] ([156,157] string[157,160|158,159]="d" ,[160,161] name[162,163] )[163,164] ;[164,165] ([166,167] name[167,170] ([170,171] )[171,172] ,[172,173] name[174,175] )[175,176] ?[177,178] name[179,186] .[186,187] name[187,190] ([190,191] string[191,194|192,193]="e" ,[194,195] name[196,197] )[197,198] :[199,200] name[201,208] .[208,209] name[209,212] ([212,213] string[213,216|214,215]="f" ,[216,217] name[218,219] )[219,220] ;[220,221] end=222
```

## parses: tree

```
Program[0,222] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="n"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,45]
    id: Identifier[20,23] name="inc"
    params: Identifier[24,25] name="s"
    body: BlockStatement[27,45]
      body[0]: ExpressionStatement[29,33]
        expression: UpdateExpression[29,32] operator="++"
          argument: Identifier[29,30] name="n"
      body[1]: ReturnStatement[34,43]
        argument: Identifier[41,42] name="s"
  body[2]: ExpressionStatement[46,105]
    expression: ConditionalExpression[46,104]
      test: SequenceExpression[47,59]
        expressions[0]: CallExpression[47,55]
          callee: Identifier[47,50] name="inc"
          arguments: TemplateLiteral[51,54]
            quasis: TemplateElement[52,53] value={"raw":",","cooked":","} tail
        expressions[1]: UnaryExpression[57,59] prefix operator="!"
          argument: Identifier[58,59] name="n"
      consequent: CallExpression[63,82]
        callee: MemberExpression[63,74]
          object: Identifier[63,70] name="console"
          property: Identifier[71,74] name="log"
        arguments[0]: Literal[75,78] value="a" raw="\"a\""
        arguments[1]: Identifier[80,81] name="n"
      alternate: CallExpression[85,104]
        callee: MemberExpression[85,96]
          object: Identifier[85,92] name="console"
          property: Identifier[93,96] name="log"
        arguments[0]: Literal[97,100] value="b" raw="\"b\""
        arguments[1]: Identifier[102,103] name="n"
  body[3]: ExpressionStatement[106,165]
    expression: ConditionalExpression[106,164]
      test: SequenceExpression[107,119]
        expressions[0]: CallExpression[107,115]
          callee: Identifier[107,110] name="inc"
          arguments: Literal[111,114] raw="/,/"
        expressions[1]: UnaryExpression[117,119] prefix operator="!"
          argument: Identifier[118,119] name="n"
      consequent: CallExpression[123,142]
        callee: MemberExpression[123,134]
          object: Identifier[123,130] name="console"
          property: Identifier[131,134] name="log"
        arguments[0]: Literal[135,138] value="c" raw="\"c\""
        arguments[1]: Identifier[140,141] name="n"
      alternate: CallExpression[145,164]
        callee: MemberExpression[145,156]
          object: Identifier[145,152] name="console"
          property: Identifier[153,156] name="log"
        arguments[0]: Literal[157,160] value="d" raw="\"d\""
        arguments[1]: Identifier[162,163] name="n"
  body[4]: ExpressionStatement[166,221]
    expression: ConditionalExpression[166,220]
      test: SequenceExpression[167,175]
        expressions[0]: CallExpression[167,172]
          callee: Identifier[167,170] name="inc"
        expressions[1]: Identifier[174,175] name="n"
      consequent: CallExpression[179,198]
        callee: MemberExpression[179,190]
          object: Identifier[179,186] name="console"
          property: Identifier[187,190] name="log"
        arguments[0]: Literal[191,194] value="e" raw="\"e\""
        arguments[1]: Identifier[196,197] name="n"
      alternate: CallExpression[201,220]
        callee: MemberExpression[201,212]
          object: Identifier[201,208] name="console"
          property: Identifier[209,212] name="log"
        arguments[0]: Literal[213,216] value="f" raw="\"f\""
        arguments[1]: Identifier[218,219] name="n"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function inc(s) {
  n++;
  return s;
}
(inc(`,`), !n) ? console.log("a", n) : console.log("b", n);
(inc(/,/), !n) ? console.log("c", n) : console.log("d", n);
(inc(), n) ? console.log("e", n) : console.log("f", n);
```

## prints {"mode":"minify"}: code

```
var n=0;function inc(s){n++;return s}(inc(`,`),!n)?console.log("a",n):console.log("b",n);(inc(/,/),!n)?console.log("c",n):console.log("d",n);(inc(),n)?console.log("e",n):console.log("f",n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var n=0;function inc(s){return n++,s}inc(`,`),!n?console.log("a",n):console.log("b",n),inc(/,/),!n?console.log("c",n):console.log("d",n),inc(),n?console.log("e",n):console.log("f",n);
```

## prints {"mode":"copy"}: code

```
var n = 0;
function inc(s) { n++; return s; }
(inc(`,`), !n) ? console.log("a", n) : console.log("b", n);
(inc(/,/), !n) ? console.log("c", n) : console.log("d", n);
(inc(), n) ? console.log("e", n) : console.log("f", n);

```
