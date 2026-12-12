## tokenizes: tokens

```
comment[0,78|2,78|0,2]// var[79,82] name[83,87] =[88,89] new[90,93] ([94,95] function[95,103] ([104,105] name[105,106] )[106,107] {[108,109] return[110,116] function[117,125] name[126,130] ([130,131] )[131,132] {[133,134] this[135,139] .[139,140] name[140,141] =[142,143] name[144,145] ;[145,146] }[147,148] ;[148,149] }[150,151] ([151,152] num[152,153] )[153,154] )[154,155] ([155,156] )[156,157] ;[157,158] name[159,166] .[166,167] name[167,170] ([170,171] name[171,175] .[175,176] name[176,177] )[177,178] ;[178,179] name[180,187] .[187,188] name[188,191] ([191,192] new[192,195] ([196,197] function[197,205] ([206,207] )[207,208] {[209,210] return[211,217] function[218,226] ([227,228] )[228,229] {[230,231] this[232,236] .[236,237] name[237,238] =[239,240] num[241,242] ;[242,243] }[244,245] ;[245,246] }[247,248] ([248,249] )[249,250] )[250,251] ([251,252] )[252,253] .[253,254] name[254,255] )[255,256] ;[256,257] name[258,265] .[265,266] name[266,269] ([269,270] new[270,273] ([274,275] function[275,283] ([284,285] )[285,286] {[287,288] return[289,295] class[296,301] {[302,303] name[304,315] ([315,316] name[316,317] )[317,318] {[319,320] this[321,325] .[325,326] name[326,327] =[328,329] name[330,331] ;[331,332] }[333,334] }[335,336] ;[336,337] }[338,339] ([339,340] )[340,341] )[341,342] ([342,343] num[343,344] )[344,345] .[345,346] name[346,347] )[347,348] ;[348,349] name[350,357] .[357,358] name[358,361] ([361,362] new[362,365] ([366,367] function[367,375] ([376,377] )[377,378] {[379,380] return[381,387] function[388,396] ([397,398] name[398,399] )[399,400] {[401,402] this[403,407] .[407,408] name[408,409] =[410,411] name[412,413] ;[413,414] }[415,416] ;[416,417] }[418,419] ([419,420] )[420,421] )[421,422] ([422,423] num[423,424] )[424,425] .[425,426] name[426,427] )[427,428] ;[428,429] end=430
```

## parses: tree

```
Program[0,430] sourceType="module"
  body[0]: VariableDeclaration[79,158] kind="var"
    declarations: VariableDeclarator[83,157]
      id: Identifier[83,87] name="made"
      init: NewExpression[90,157]
        callee: CallExpression[95,154]
          callee: FunctionExpression[95,151]
            params: Identifier[105,106] name="a"
            body: BlockStatement[108,151]
              body: ReturnStatement[110,149]
                argument: FunctionExpression[117,148]
                  id: Identifier[126,130] name="Made"
                  body: BlockStatement[133,148]
                    body: ExpressionStatement[135,146]
                      expression: AssignmentExpression[135,145] operator="="
                        left: MemberExpression[135,141]
                          object: ThisExpression[135,139]
                          property: Identifier[140,141] name="a"
                        right: Identifier[144,145] name="a"
          arguments: Literal[152,153] value=7 raw="7"
  body[1]: ExpressionStatement[159,179]
    expression: CallExpression[159,178]
      callee: MemberExpression[159,170]
        object: Identifier[159,166] name="console"
        property: Identifier[167,170] name="log"
      arguments: MemberExpression[171,177]
        object: Identifier[171,175] name="made"
        property: Identifier[176,177] name="a"
  body[2]: ExpressionStatement[180,257]
    expression: CallExpression[180,256]
      callee: MemberExpression[180,191]
        object: Identifier[180,187] name="console"
        property: Identifier[188,191] name="log"
      arguments: MemberExpression[192,255]
        object: NewExpression[192,253]
          callee: CallExpression[197,250]
            callee: FunctionExpression[197,248]
              body: BlockStatement[209,248]
                body: ReturnStatement[211,246]
                  argument: FunctionExpression[218,245]
                    body: BlockStatement[230,245]
                      body: ExpressionStatement[232,243]
                        expression: AssignmentExpression[232,242] operator="="
                          left: MemberExpression[232,238]
                            object: ThisExpression[232,236]
                            property: Identifier[237,238] name="b"
                          right: Literal[241,242] value=2 raw="2"
        property: Identifier[254,255] name="b"
  body[3]: ExpressionStatement[258,349]
    expression: CallExpression[258,348]
      callee: MemberExpression[258,269]
        object: Identifier[258,265] name="console"
        property: Identifier[266,269] name="log"
      arguments: MemberExpression[270,347]
        object: NewExpression[270,345]
          callee: CallExpression[275,341]
            callee: FunctionExpression[275,339]
              body: BlockStatement[287,339]
                body: ReturnStatement[289,337]
                  argument: ClassExpression[296,336]
                    body: ClassBody[302,336]
                      body: MethodDefinition[304,334] kind="constructor"
                        key: Identifier[304,315] name="constructor"
                        value: FunctionExpression[315,334]
                          params: Identifier[316,317] name="c"
                          body: BlockStatement[319,334]
                            body: ExpressionStatement[321,332]
                              expression: AssignmentExpression[321,331] operator="="
                                left: MemberExpression[321,327]
                                  object: ThisExpression[321,325]
                                  property: Identifier[326,327] name="c"
                                right: Identifier[330,331] name="c"
          arguments: Literal[343,344] value=3 raw="3"
        property: Identifier[346,347] name="c"
  body[4]: ExpressionStatement[350,429]
    expression: CallExpression[350,428]
      callee: MemberExpression[350,361]
        object: Identifier[350,357] name="console"
        property: Identifier[358,361] name="log"
      arguments: MemberExpression[362,427]
        object: NewExpression[362,425]
          callee: CallExpression[367,421]
            callee: FunctionExpression[367,419]
              body: BlockStatement[379,419]
                body: ReturnStatement[381,417]
                  argument: FunctionExpression[388,416]
                    params: Identifier[398,399] name="d"
                    body: BlockStatement[401,416]
                      body: ExpressionStatement[403,414]
                        expression: AssignmentExpression[403,413] operator="="
                          left: MemberExpression[403,409]
                            object: ThisExpression[403,407]
                            property: Identifier[408,409] name="d"
                          right: Identifier[412,413] name="d"
          arguments: Literal[423,424] value=4 raw="4"
        property: Identifier[426,427] name="d"
```

## prints {"mode":"beautify"}: code

```
var made =
  new (
    function(a) {
      return function Made() {
        this.a = a;
      };
    }(7)
  );
console.log(made.a);
console.log(
  (
    new (
      function() {
        return function() {
          this.b = 2;
        };
      }()
    )
  ).b
);
console.log(
  new (
    function() {
      return class {
        constructor(c) {
          this.c = c;
        }
      };
    }()
  )(3).c
);
console.log(
  new (
    function() {
      return function(d) {
        this.d = d;
      };
    }()
  )(4).d
);
```

## prints {"mode":"minify"}: code

```
var made=new(function(a){return function Made(){this.a=a}}(7));console.log(made.a);console.log((new(function(){return function(){this.b=2}}())).b);console.log(new(function(){return class{constructor(c){this.c=c}}}())(3).c);console.log(new(function(){return function(d){this.d=d}}())(4).d);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var made=new function(){this.a=7};console.log(made.a),console.log((new function(){this.b=2}).b),console.log(new class{constructor(c){this.c=c}}(3).c),console.log(new function(d){this.d=d}(4).d);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var made=new function(){this.a=7};console.log(made.a),console.log((new function(){this.b=2}).b),console.log(new class{constructor(c){this.c=c}}(3).c),console.log(new function(d){this.d=d}(4).d);
```

## prints {"mode":"copy"}: code

```
// `new` of a call printing as the function or class it returns takes it bare.
var made = new (function (a) { return function Made() { this.a = a; }; }(7))();
console.log(made.a);
console.log(new (function () { return function () { this.b = 2; }; }())().b);
console.log(new (function () { return class { constructor(c) { this.c = c; } }; }())(3).c);
console.log(new (function () { return function (d) { this.d = d; }; }())(4).d);

```
