## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,15|13,14]="a" )[15,16] ;[16,17] function[18,26] name[27,34] ([34,35] )[35,36] {[37,38] return[39,45] string[46,55|47,54]="between" ;[55,56] }[57,58] name[59,66] .[66,67] name[67,70] ([70,71] name[71,78] ([78,79] )[79,80] ,[80,81] num[82,83] )[83,84] ;[84,85] name[86,93] .[93,94] name[94,97] ([97,98] string[98,101|99,100]="b" )[101,102] ;[102,103] function[104,112] name[113,123] ([123,124] )[124,125] {[126,127] return[128,134] string[135,145|136,144]="declared" ;[145,146] }[147,148] name[149,159] =[160,161] ([162,163] )[163,164] =>[165,167] string[168,173|169,172]="set" ;[173,174] name[175,182] .[182,183] name[183,186] ([186,187] name[187,197] ([197,198] )[198,199] )[199,200] ;[200,201] !/~[202,203] function[203,211] ([212,213] )[213,214] {[215,216] name[217,224] .[224,225] name[225,228] ([228,229] string[229,239|230,238]="in place" )[239,240] ;[240,241] }[242,243] ([243,244] )[244,245] ;[245,246] function[247,255] name[256,261] ([261,262] )[262,263] {[264,265] return[266,272] string[273,280|274,279]="after" ;[280,281] }[282,283] name[284,291] .[291,292] name[292,295] ([295,296] name[296,301] ([301,302] )[302,303] )[303,304] ;[304,305] string[306,312|307,311]="text" ;[312,313] function[314,322] name[323,327] ([327,328] )[328,329] {[330,331] return[332,338] string[339,345|340,344]="last" ;[345,346] }[347,348] name[349,356] .[356,357] name[357,360] ([360,361] name[361,365] ([365,366] )[366,367] )[367,368] ;[368,369] end=370
```

## parses: tree

```
Program[0,370] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: CallExpression[0,16]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: Literal[12,15] value="a" raw="\"a\""
  body[1]: FunctionDeclaration[18,58]
    id: Identifier[27,34] name="between"
    body: BlockStatement[37,58]
      body: ReturnStatement[39,56]
        argument: Literal[46,55] value="between" raw="\"between\""
  body[2]: ExpressionStatement[59,85]
    expression: CallExpression[59,84]
      callee: MemberExpression[59,70]
        object: Identifier[59,66] name="console"
        property: Identifier[67,70] name="log"
      arguments[0]: CallExpression[71,80]
        callee: Identifier[71,78] name="between"
      arguments[1]: Literal[82,83] value=1 raw="1"
  body[3]: ExpressionStatement[86,103]
    expression: CallExpression[86,102]
      callee: MemberExpression[86,97]
        object: Identifier[86,93] name="console"
        property: Identifier[94,97] name="log"
      arguments: Literal[98,101] value="b" raw="\"b\""
  body[4]: FunctionDeclaration[104,148]
    id: Identifier[113,123] name="reassigned"
    body: BlockStatement[126,148]
      body: ReturnStatement[128,146]
        argument: Literal[135,145] value="declared" raw="\"declared\""
  body[5]: ExpressionStatement[149,174]
    expression: AssignmentExpression[149,173] operator="="
      left: Identifier[149,159] name="reassigned"
      right: ArrowFunctionExpression[162,173] expression
        body: Literal[168,173] value="set" raw="\"set\""
  body[6]: ExpressionStatement[175,201]
    expression: CallExpression[175,200]
      callee: MemberExpression[175,186]
        object: Identifier[175,182] name="console"
        property: Identifier[183,186] name="log"
      arguments: CallExpression[187,199]
        callee: Identifier[187,197] name="reassigned"
  body[7]: ExpressionStatement[202,246]
    expression: UnaryExpression[202,245] prefix operator="!"
      argument: CallExpression[203,245]
        callee: FunctionExpression[203,243]
          body: BlockStatement[215,243]
            body: ExpressionStatement[217,241]
              expression: CallExpression[217,240]
                callee: MemberExpression[217,228]
                  object: Identifier[217,224] name="console"
                  property: Identifier[225,228] name="log"
                arguments: Literal[229,239] value="in place" raw="\"in place\""
  body[8]: FunctionDeclaration[247,283]
    id: Identifier[256,261] name="after"
    body: BlockStatement[264,283]
      body: ReturnStatement[266,281]
        argument: Literal[273,280] value="after" raw="\"after\""
  body[9]: ExpressionStatement[284,305]
    expression: CallExpression[284,304]
      callee: MemberExpression[284,295]
        object: Identifier[284,291] name="console"
        property: Identifier[292,295] name="log"
      arguments: CallExpression[296,303]
        callee: Identifier[296,301] name="after"
  body[10]: ExpressionStatement[306,313]
    expression: Literal[306,312] value="text" raw="\"text\""
  body[11]: FunctionDeclaration[314,348]
    id: Identifier[323,327] name="last"
    body: BlockStatement[330,348]
      body: ReturnStatement[332,346]
        argument: Literal[339,345] value="last" raw="\"last\""
  body[12]: ExpressionStatement[349,369]
    expression: CallExpression[349,368]
      callee: MemberExpression[349,360]
        object: Identifier[349,356] name="console"
        property: Identifier[357,360] name="log"
      arguments: CallExpression[361,367]
        callee: Identifier[361,365] name="last"
```

## prints {"mode":"beautify"}: code

```
console.log("a");
function between() {
  return "between";
}
console.log(between(), 1);
console.log("b");
function reassigned() {
  return "declared";
}
reassigned = () => "set";
console.log(reassigned());
!function () {
  console.log("in place");
}();
function after() {
  return "after";
}
console.log(after());
"text";
function last() {
  return "last";
}
console.log(last());
```

## prints {"mode":"minify"}: code

```
console.log("a");function between(){return"between"}console.log(between(),1);console.log("b");function reassigned(){return"declared"}reassigned=()=>"set";console.log(reassigned());!function(){console.log("in place")}();function after(){return"after"}console.log(after());"text";function last(){return"last"}console.log(last());
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function between(){return"between"}function reassigned(){return"declared"}function after(){return"after"}function last(){return"last"}console.log("a"),console.log(between(),1),console.log("b"),reassigned=()=>"set",console.log(reassigned()),console.log("in place"),console.log(after()),console.log(last());
```

## prints {"mode":"copy"}: code

```
console.log("a");
function between() { return "between"; }
console.log(between(), 1);
console.log("b");
function reassigned() { return "declared"; }
reassigned = () => "set";
console.log(reassigned());
!function () { console.log("in place"); }();
function after() { return "after"; }
console.log(after());
"text";
function last() { return "last"; }
console.log(last());

```
