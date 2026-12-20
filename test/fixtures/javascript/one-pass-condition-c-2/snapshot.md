## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,23] ([23,24] name[24,25] )[25,26] {[27,28] name[29,30] ++/--[30,32] ;[32,33] return[34,40] name[41,42] ;[42,43] }[44,45] function[46,54] name[55,56] ([56,57] )[57,58] {[59,60] return[61,67] name[68,69] +/-[70,71] num[72,73] ;[73,74] }[75,76] ([77,78] name[78,81] ([81,82] string[82,85|83,84]="," )[85,86] ,[86,87] !/~[88,89] ([89,90] name[90,91] =[92,93] name[94,95] ([95,96] )[96,97] )[97,98] )[98,99] ?[100,101] name[102,109] .[109,110] name[110,113] ([113,114] string[114,117|115,116]="a" ,[117,118] name[119,120] )[120,121] :[122,123] name[124,131] .[131,132] name[132,135] ([135,136] string[136,139|137,138]="b" ,[139,140] name[141,142] )[142,143] ;[143,144] ([145,146] name[146,149] ([149,150] string[150,156|151,155]="(\")" )[156,157] ,[157,158] !/~[159,160] name[160,161] )[161,162] ?[163,164] name[165,172] .[172,173] name[173,176] ([176,177] string[177,180|178,179]="c" ,[180,181] name[182,183] )[183,184] :[185,186] name[187,194] .[194,195] name[195,198] ([198,199] string[199,202|200,201]="d" ,[202,203] name[204,205] )[205,206] ;[206,207] end=208
```

## parses: tree

```
Program[0,208] sourceType="module"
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
  body[2]: FunctionDeclaration[46,76]
    id: Identifier[55,56] name="m"
    body: BlockStatement[59,76]
      body: ReturnStatement[61,74]
        argument: BinaryExpression[68,73] operator="-"
          left: Identifier[68,69] name="n"
          right: Literal[72,73] value=1 raw="1"
  body[3]: ExpressionStatement[77,144]
    expression: ConditionalExpression[77,143]
      test: SequenceExpression[78,98]
        expressions[0]: CallExpression[78,86]
          callee: Identifier[78,81] name="inc"
          arguments: Literal[82,85] value="," raw="\",\""
        expressions[1]: UnaryExpression[88,98] prefix operator="!"
          argument: AssignmentExpression[90,97] operator="="
            left: Identifier[90,91] name="n"
            right: CallExpression[94,97]
              callee: Identifier[94,95] name="m"
      consequent: CallExpression[102,121]
        callee: MemberExpression[102,113]
          object: Identifier[102,109] name="console"
          property: Identifier[110,113] name="log"
        arguments[0]: Literal[114,117] value="a" raw="\"a\""
        arguments[1]: Identifier[119,120] name="n"
      alternate: CallExpression[124,143]
        callee: MemberExpression[124,135]
          object: Identifier[124,131] name="console"
          property: Identifier[132,135] name="log"
        arguments[0]: Literal[136,139] value="b" raw="\"b\""
        arguments[1]: Identifier[141,142] name="n"
  body[4]: ExpressionStatement[145,207]
    expression: ConditionalExpression[145,206]
      test: SequenceExpression[146,161]
        expressions[0]: CallExpression[146,157]
          callee: Identifier[146,149] name="inc"
          arguments: Literal[150,156] value="(\")" raw="\"(\\\")\""
        expressions[1]: UnaryExpression[159,161] prefix operator="!"
          argument: Identifier[160,161] name="n"
      consequent: CallExpression[165,184]
        callee: MemberExpression[165,176]
          object: Identifier[165,172] name="console"
          property: Identifier[173,176] name="log"
        arguments[0]: Literal[177,180] value="c" raw="\"c\""
        arguments[1]: Identifier[182,183] name="n"
      alternate: CallExpression[187,206]
        callee: MemberExpression[187,198]
          object: Identifier[187,194] name="console"
          property: Identifier[195,198] name="log"
        arguments[0]: Literal[199,202] value="d" raw="\"d\""
        arguments[1]: Identifier[204,205] name="n"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function inc(s) {
  n++;
  return s;
}
function m() {
  return n - 1;
}
(inc(","), !(n = m())) ? console.log("a", n) : console.log("b", n);
(inc('(")'), !n) ? console.log("c", n) : console.log("d", n);
```

## prints {"mode":"minify"}: code

```
var n=0;function inc(s){n++;return s}function m(){return n-1}(inc(","),!(n=m()))?console.log("a",n):console.log("b",n);(inc('(")'),!n)?console.log("c",n):console.log("d",n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var n=0;function inc(s){return n++,s}function m(){return n-1}inc(","),(n=m())?console.log("b",n):console.log("a",n),inc('(")'),n?console.log("d",n):console.log("c",n);
```

## prints {"mode":"copy"}: code

```
var n = 0;
function inc(s) { n++; return s; }
function m() { return n - 1; }
(inc(","), !(n = m())) ? console.log("a", n) : console.log("b", n);
(inc("(\")"), !n) ? console.log("c", n) : console.log("d", n);

```
