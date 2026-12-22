## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] )[17,18] {[19,20] name[25,34] [[34,35] num[35,36] ][36,37] =[38,39] num[40,41] ;[41,42] return[47,53] [[54,55] name[55,56] ,[56,57] name[58,67] [[67,68] num[68,69] ][69,70] ][70,71] ;[71,72] }[73,74] function[76,84] name[85,91] ([91,92] name[92,93] )[93,94] {[95,96] string[101,113|102,112]="use strict" ;[113,114] name[119,128] [[128,129] num[129,130] ][130,131] =[132,133] num[134,135] ;[135,136] return[141,147] [[148,149] name[149,150] ,[150,151] name[152,161] [[161,162] num[162,163] ][163,164] ][164,165] ;[165,166] }[167,168] function[170,178] name[179,189] ([189,190] )[190,191] {[192,193] string[198,210|199,209]="use strict" ;[210,211] return[216,222] this[223,227] ;[227,228] }[229,230] name[232,239] .[239,240] name[240,243] ([243,244] name[244,250] ([250,251] num[251,252] )[252,253] .[253,254] name[254,258] ([258,259] )[259,260] )[260,261] ;[261,262] name[263,270] .[270,271] name[271,274] ([274,275] name[275,281] ([281,282] num[282,283] )[283,284] .[284,285] name[285,289] ([289,290] )[290,291] )[291,292] ;[292,293] name[294,301] .[301,302] name[302,305] ([305,306] typeof[306,312] name[313,323] ([323,324] )[324,325] )[325,326] ;[326,327] end=328
```

## parses: tree

```
Program[0,328] sourceType="module"
  body[0]: FunctionDeclaration[0,74]
    id: Identifier[9,15] name="sloppy"
    params: Identifier[16,17] name="a"
    body: BlockStatement[19,74]
      body[0]: ExpressionStatement[25,42]
        expression: AssignmentExpression[25,41] operator="="
          left: MemberExpression[25,37] computed
            object: Identifier[25,34] name="arguments"
            property: Literal[35,36] value=0 raw="0"
          right: Literal[40,41] value=1 raw="1"
      body[1]: ReturnStatement[47,72]
        argument: ArrayExpression[54,71]
          elements[0]: Identifier[55,56] name="a"
          elements[1]: MemberExpression[58,70] computed
            object: Identifier[58,67] name="arguments"
            property: Literal[68,69] value=0 raw="0"
  body[1]: FunctionDeclaration[76,168]
    id: Identifier[85,91] name="strict"
    params: Identifier[92,93] name="a"
    body: BlockStatement[95,168]
      body[0]: ExpressionStatement[101,114] directive="use strict"
        expression: Literal[101,113] value="use strict" raw="\"use strict\""
      body[1]: ExpressionStatement[119,136]
        expression: AssignmentExpression[119,135] operator="="
          left: MemberExpression[119,131] computed
            object: Identifier[119,128] name="arguments"
            property: Literal[129,130] value=0 raw="0"
          right: Literal[134,135] value=1 raw="1"
      body[2]: ReturnStatement[141,166]
        argument: ArrayExpression[148,165]
          elements[0]: Identifier[149,150] name="a"
          elements[1]: MemberExpression[152,164] computed
            object: Identifier[152,161] name="arguments"
            property: Literal[162,163] value=0 raw="0"
  body[2]: FunctionDeclaration[170,230]
    id: Identifier[179,189] name="strictThis"
    body: BlockStatement[192,230]
      body[0]: ExpressionStatement[198,211] directive="use strict"
        expression: Literal[198,210] value="use strict" raw="\"use strict\""
      body[1]: ReturnStatement[216,228]
        argument: ThisExpression[223,227]
  body[3]: ExpressionStatement[232,262]
    expression: CallExpression[232,261]
      callee: MemberExpression[232,243]
        object: Identifier[232,239] name="console"
        property: Identifier[240,243] name="log"
      arguments: CallExpression[244,260]
        callee: MemberExpression[244,258]
          object: CallExpression[244,253]
            callee: Identifier[244,250] name="sloppy"
            arguments: Literal[251,252] value=0 raw="0"
          property: Identifier[254,258] name="join"
  body[4]: ExpressionStatement[263,293]
    expression: CallExpression[263,292]
      callee: MemberExpression[263,274]
        object: Identifier[263,270] name="console"
        property: Identifier[271,274] name="log"
      arguments: CallExpression[275,291]
        callee: MemberExpression[275,289]
          object: CallExpression[275,284]
            callee: Identifier[275,281] name="strict"
            arguments: Literal[282,283] value=0 raw="0"
          property: Identifier[285,289] name="join"
  body[5]: ExpressionStatement[294,327]
    expression: CallExpression[294,326]
      callee: MemberExpression[294,305]
        object: Identifier[294,301] name="console"
        property: Identifier[302,305] name="log"
      arguments: UnaryExpression[306,325] prefix operator="typeof"
        argument: CallExpression[313,325]
          callee: Identifier[313,323] name="strictThis"
```

## prints {"mode":"beautify"}: code

```
function sloppy(a) {
  arguments[0] = 1;
  return [a, arguments[0]];
}

function strict(a) {
  "use strict";
  arguments[0] = 1;
  return [a, arguments[0]];
}

function strictThis() {
  "use strict";
  return this;
}

console.log(sloppy(0).join());
console.log(strict(0).join());
console.log(typeof strictThis());
```

## prints {"mode":"minify"}: code

```
function sloppy(a){arguments[0]=1;return[a,arguments[0]]}function strict(a){"use strict";arguments[0]=1;return[a,arguments[0]]}function strictThis(){"use strict";return this}console.log(sloppy(0).join());console.log(strict(0).join());console.log(typeof strictThis());
```

## prints {"mode":"minify","compress":{"defaults":false,"if_return":true,"module":false,"passes":10},"mangle":false}: code

```
function sloppy(a){arguments[0]=1;return[a,arguments[0]]}function strict(a){"use strict";arguments[0]=1;return[a,arguments[0]]}function strictThis(){"use strict";return this}console.log(sloppy(0).join());console.log(strict(0).join());console.log(typeof strictThis());
```

## prints {"mode":"copy"}: code

```
function sloppy(a) {
    arguments[0] = 1;
    return [a, arguments[0]];
}

function strict(a) {
    "use strict";
    arguments[0] = 1;
    return [a, arguments[0]];
}

function strictThis() {
    "use strict";
    return this;
}

console.log(sloppy(0).join());
console.log(strict(0).join());
console.log(typeof strictThis());

```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
function sloppy(t){return arguments[0]=1,[t,arguments[0]]}function strict(t){"use strict";return arguments[0]=1,[t,arguments[0]]}function strictThis(){"use strict";return this}console.log(sloppy(0).join()),console.log(strict(0).join()),console.log(typeof strictThis());
```
