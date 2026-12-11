## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,34] )[34,35] {[36,37] name[39,42] .[42,43] name[43,47] ([47,48] string[48,55|49,54]="check" )[55,56] ;[56,57] return[59,65] name[66,71] ;[71,72] }[73,74] if[75,77] ([78,79] name[79,84] ([84,85] num[85,86] )[86,87] )[87,88] name[89,96] :[96,97] name[98,101] .[101,102] name[102,106] ([106,107] string[107,113|108,112]="then" )[113,114] ;[114,115] else[116,120] name[121,124] .[124,125] name[125,129] ([129,130] string[130,136|131,135]="else" )[136,137] ;[137,138] if[139,141] ([142,143] name[143,148] ([148,149] num[149,150] )[150,151] )[151,152] name[153,156] .[156,157] name[157,161] ([161,162] string[162,168|163,167]="then" )[168,169] ;[169,170] else[171,175] name[176,181] :[181,182] name[183,186] .[186,187] name[187,191] ([191,192] string[192,198|193,197]="else" )[198,199] ;[199,200] if[201,203] ([204,205] name[205,210] ([210,211] num[211,212] )[212,213] )[213,214] name[215,220] :[220,221] name[222,227] :[227,228] name[229,232] .[232,233] name[233,237] ([237,238] string[238,246|239,245]="nested" )[246,247] ;[247,248] else[249,253] name[254,257] .[257,258] name[258,262] ([262,263] string[263,275|264,274]="not nested" )[275,276] ;[276,277] if[278,280] ([281,282] name[282,287] ([287,288] num[288,289] )[289,290] )[290,291] comment[292,303|294,301|292,294]/* name[304,313] :[313,314] name[315,318] .[318,319] name[319,323] ([323,324] string[324,335|325,334]="commented" )[335,336] ;[336,337] else[338,342] name[343,346] .[346,347] name[347,351] ([351,352] string[352,367|353,366]="not commented" )[367,368] ;[368,369] name[370,377] .[377,378] name[378,381] ([381,382] name[382,385] .[385,386] name[386,390] ([390,391] )[391,392] )[392,393] ;[393,394] end=395
```

## parses: tree

```
Program[0,395] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,74]
    id: Identifier[23,28] name="check"
    params: Identifier[29,34] name="value"
    body: BlockStatement[36,74]
      body[0]: ExpressionStatement[39,57]
        expression: CallExpression[39,56]
          callee: MemberExpression[39,47]
            object: Identifier[39,42] name="log"
            property: Identifier[43,47] name="push"
          arguments: Literal[48,55] value="check" raw="\"check\""
      body[1]: ReturnStatement[59,72]
        argument: Identifier[66,71] name="value"
  body[2]: IfStatement[75,138]
    test: CallExpression[79,87]
      callee: Identifier[79,84] name="check"
      arguments: Literal[85,86] value=1 raw="1"
    consequent: LabeledStatement[89,115]
      label: Identifier[89,96] name="labeled"
      body: ExpressionStatement[98,115]
        expression: CallExpression[98,114]
          callee: MemberExpression[98,106]
            object: Identifier[98,101] name="log"
            property: Identifier[102,106] name="push"
          arguments: Literal[107,113] value="then" raw="\"then\""
    alternate: ExpressionStatement[121,138]
      expression: CallExpression[121,137]
        callee: MemberExpression[121,129]
          object: Identifier[121,124] name="log"
          property: Identifier[125,129] name="push"
        arguments: Literal[130,136] value="else" raw="\"else\""
  body[3]: IfStatement[139,200]
    test: CallExpression[143,151]
      callee: Identifier[143,148] name="check"
      arguments: Literal[149,150] value=0 raw="0"
    consequent: ExpressionStatement[153,170]
      expression: CallExpression[153,169]
        callee: MemberExpression[153,161]
          object: Identifier[153,156] name="log"
          property: Identifier[157,161] name="push"
        arguments: Literal[162,168] value="then" raw="\"then\""
    alternate: LabeledStatement[176,200]
      label: Identifier[176,181] name="other"
      body: ExpressionStatement[183,200]
        expression: CallExpression[183,199]
          callee: MemberExpression[183,191]
            object: Identifier[183,186] name="log"
            property: Identifier[187,191] name="push"
          arguments: Literal[192,198] value="else" raw="\"else\""
  body[4]: IfStatement[201,277]
    test: CallExpression[205,213]
      callee: Identifier[205,210] name="check"
      arguments: Literal[211,212] value=1 raw="1"
    consequent: LabeledStatement[215,248]
      label: Identifier[215,220] name="outer"
      body: LabeledStatement[222,248]
        label: Identifier[222,227] name="inner"
        body: ExpressionStatement[229,248]
          expression: CallExpression[229,247]
            callee: MemberExpression[229,237]
              object: Identifier[229,232] name="log"
              property: Identifier[233,237] name="push"
            arguments: Literal[238,246] value="nested" raw="\"nested\""
    alternate: ExpressionStatement[254,277]
      expression: CallExpression[254,276]
        callee: MemberExpression[254,262]
          object: Identifier[254,257] name="log"
          property: Identifier[258,262] name="push"
        arguments: Literal[263,275] value="not nested" raw="\"not nested\""
  body[5]: IfStatement[278,369]
    test: CallExpression[282,290]
      callee: Identifier[282,287] name="check"
      arguments: Literal[288,289] value=1 raw="1"
    consequent: LabeledStatement[304,337]
      label: Identifier[304,313] name="commented"
      body: ExpressionStatement[315,337]
        expression: CallExpression[315,336]
          callee: MemberExpression[315,323]
            object: Identifier[315,318] name="log"
            property: Identifier[319,323] name="push"
          arguments: Literal[324,335] value="commented" raw="\"commented\""
    alternate: ExpressionStatement[343,369]
      expression: CallExpression[343,368]
        callee: MemberExpression[343,351]
          object: Identifier[343,346] name="log"
          property: Identifier[347,351] name="push"
        arguments: Literal[352,367] value="not commented" raw="\"not commented\""
  body[6]: ExpressionStatement[370,394]
    expression: CallExpression[370,393]
      callee: MemberExpression[370,381]
        object: Identifier[370,377] name="console"
        property: Identifier[378,381] name="log"
      arguments: CallExpression[382,392]
        callee: MemberExpression[382,390]
          object: Identifier[382,385] name="log"
          property: Identifier[386,390] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function check(value) {
  log.push("check");
  return value;
}
if (check(1)) labeled: log.push("then"); else log.push("else");
if (check(0)) log.push("then"); else other: log.push("else");
if (check(1)) outer: inner: log.push("nested"); else log.push("not nested");
if (check(1)) commented: log.push("commented"); else log.push("not commented");
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function check(value){log.push("check");return value}if(check(1))labeled:log.push("then");else log.push("else");if(check(0))log.push("then");else other:log.push("else");if(check(1))outer:inner:log.push("nested");else log.push("not nested");if(check(1))commented:log.push("commented");else log.push("not commented");console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function check(value){return log.push("check"),value}check(1)?log.push("then"):log.push("else"),check(0)?log.push("then"):log.push("else"),check(1)?log.push("nested"):log.push("not nested");if(check(1))/*! kept */commented:log.push("commented");else log.push("not commented");console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function check(value) {
	log.push("check");
	return value;
}
if (check(1)) labeled: log.push("then");
else log.push("else");
if (check(0)) log.push("then");
else other: log.push("else");
if (check(1)) outer: inner: log.push("nested");
else log.push("not nested");
if (check(1)) /*! kept */ commented: log.push("commented");
else log.push("not commented");
console.log(log.join());

```
