## tokenizes: tokens

```
comment[0,79|2,79|0,2]// name[80,87] .[87,88] name[88,91] ([91,92] [[92,93] [[93,94] num[94,95] ,[95,96] num[97,98] ][98,99] ,[99,100] [[101,102] num[102,103] ,[103,104] num[105,106] ][106,107] ][107,108] [[108,109] num[109,110] ][110,111] [[111,112] num[112,113] ][113,114] +/-[115,116] num[117,118] )[118,119] ;[119,120] name[121,128] .[128,129] name[129,132] ([132,133] [[133,134] num[134,135] ,[135,136] ,[137,138] num[139,140] ,[140,141] num[142,143] ][143,144] [[144,145] num[145,146] +/-[147,148] num[149,150] ][150,151] +/-[152,153] num[154,155] )[155,156] ;[156,157] name[158,165] .[165,166] name[166,169] ([169,170] string[170,174|171,173]="ab" [[174,175] num[175,176] ][176,177] *[178,179] num[180,181] )[181,182] ;[182,183] var[184,187] name[188,189] =[190,191] function[192,200] ([201,202] )[202,203] {[204,205] name[207,214] .[214,215] name[215,218] ([218,219] string[219,222|220,221]="x" )[222,223] ;[223,224] return[226,232] num[233,234] ;[234,235] }[236,237] ;[237,238] comment[239,311|241,311|239,241]// name[312,319] .[319,320] name[320,323] ([323,324] [[324,325] [[325,326] num[326,327] ,[327,328] name[329,330] ([330,331] )[331,332] ][332,333] ,[333,334] [[335,336] num[336,337] ,[337,338] num[339,340] ][340,341] ][341,342] [[342,343] num[343,344] ][344,345] [[345,346] num[346,347] ][347,348] +/-[349,350] num[351,352] )[352,353] ;[353,354] name[355,362] .[362,363] name[363,366] ([366,367] [[367,368] num[368,369] ,[369,370] ,[371,372] name[373,374] ([374,375] )[375,376] ][376,377] [[377,378] num[378,379] ][379,380] +/-[381,382] num[383,384] )[384,385] ;[385,386] name[387,394] .[394,395] name[395,398] ([398,399] [[399,400] [[400,401] num[401,402] ,[402,403] num[404,405] ][405,406] ,[406,407] ,[408,409] [[410,411] num[411,412] ,[412,413] num[414,415] ][415,416] ][416,417] [[417,418] num[418,419] ][419,420] [[420,421] num[421,422] ][422,423] +/-[424,425] num[426,427] )[427,428] ;[428,429] end=430
```

## parses: tree

```
Program[0,430] sourceType="module"
  body[0]: ExpressionStatement[80,120]
    expression: CallExpression[80,119]
      callee: MemberExpression[80,91]
        object: Identifier[80,87] name="console"
        property: Identifier[88,91] name="log"
      arguments: BinaryExpression[92,118] operator="+"
        left: MemberExpression[92,114] computed
          object: MemberExpression[92,111] computed
            object: ArrayExpression[92,108]
              elements[0]: ArrayExpression[93,99]
                elements[0]: Literal[94,95] value=1 raw="1"
                elements[1]: Literal[97,98] value=2 raw="2"
              elements[1]: ArrayExpression[101,107]
                elements[0]: Literal[102,103] value=3 raw="3"
                elements[1]: Literal[105,106] value=4 raw="4"
            property: Literal[109,110] value=1 raw="1"
          property: Literal[112,113] value=1 raw="1"
        right: Literal[117,118] value=1 raw="1"
  body[1]: ExpressionStatement[121,157]
    expression: CallExpression[121,156]
      callee: MemberExpression[121,132]
        object: Identifier[121,128] name="console"
        property: Identifier[129,132] name="log"
      arguments: BinaryExpression[133,155] operator="+"
        left: MemberExpression[133,151] computed
          object: ArrayExpression[133,144]
            elements[0]: Literal[134,135] value=1 raw="1"
            elements[1]: null
            elements[2]: Literal[139,140] value=3 raw="3"
            elements[3]: Literal[142,143] value=4 raw="4"
          property: BinaryExpression[145,150] operator="-"
            left: Literal[145,146] value=6 raw="6"
            right: Literal[149,150] value=5 raw="5"
        right: Literal[154,155] value=1 raw="1"
  body[2]: ExpressionStatement[158,183]
    expression: CallExpression[158,182]
      callee: MemberExpression[158,169]
        object: Identifier[158,165] name="console"
        property: Identifier[166,169] name="log"
      arguments: BinaryExpression[170,181] operator="*"
        left: MemberExpression[170,177] computed
          object: Literal[170,174] value="ab" raw="\"ab\""
          property: Literal[175,176] value=5 raw="5"
        right: Literal[180,181] value=2 raw="2"
  body[3]: VariableDeclaration[184,238] kind="var"
    declarations: VariableDeclarator[188,237]
      id: Identifier[188,189] name="x"
      init: FunctionExpression[192,237]
        body: BlockStatement[204,237]
          body[0]: ExpressionStatement[207,224]
            expression: CallExpression[207,223]
              callee: MemberExpression[207,218]
                object: Identifier[207,214] name="console"
                property: Identifier[215,218] name="log"
              arguments: Literal[219,222] value="x" raw="\"x\""
          body[1]: ReturnStatement[226,235]
            argument: Literal[233,234] value=0 raw="0"
  body[4]: ExpressionStatement[312,354]
    expression: CallExpression[312,353]
      callee: MemberExpression[312,323]
        object: Identifier[312,319] name="console"
        property: Identifier[320,323] name="log"
      arguments: BinaryExpression[324,352] operator="+"
        left: MemberExpression[324,348] computed
          object: MemberExpression[324,345] computed
            object: ArrayExpression[324,342]
              elements[0]: ArrayExpression[325,333]
                elements[0]: Literal[326,327] value=1 raw="1"
                elements[1]: CallExpression[329,332]
                  callee: Identifier[329,330] name="x"
              elements[1]: ArrayExpression[335,341]
                elements[0]: Literal[336,337] value=3 raw="3"
                elements[1]: Literal[339,340] value=4 raw="4"
            property: Literal[343,344] value=1 raw="1"
          property: Literal[346,347] value=1 raw="1"
        right: Literal[351,352] value=1 raw="1"
  body[5]: ExpressionStatement[355,386]
    expression: CallExpression[355,385]
      callee: MemberExpression[355,366]
        object: Identifier[355,362] name="console"
        property: Identifier[363,366] name="log"
      arguments: BinaryExpression[367,384] operator="+"
        left: MemberExpression[367,380] computed
          object: ArrayExpression[367,377]
            elements[0]: Literal[368,369] value=1 raw="1"
            elements[1]: null
            elements[2]: CallExpression[373,376]
              callee: Identifier[373,374] name="x"
          property: Literal[378,379] value=1 raw="1"
        right: Literal[383,384] value=1 raw="1"
  body[6]: ExpressionStatement[387,429]
    expression: CallExpression[387,428]
      callee: MemberExpression[387,398]
        object: Identifier[387,394] name="console"
        property: Identifier[395,398] name="log"
      arguments: BinaryExpression[399,427] operator="+"
        left: MemberExpression[399,423] computed
          object: MemberExpression[399,420] computed
            object: ArrayExpression[399,417]
              elements[0]: ArrayExpression[400,406]
                elements[0]: Literal[401,402] value=1 raw="1"
                elements[1]: Literal[404,405] value=2 raw="2"
              elements[1]: null
              elements[2]: ArrayExpression[410,416]
                elements[0]: Literal[411,412] value=3 raw="3"
                elements[1]: Literal[414,415] value=4 raw="4"
            property: Literal[418,419] value=1 raw="1"
          property: Literal[421,422] value=1 raw="1"
        right: Literal[426,427] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log([[1, 2], [3, 4]][1][1] + 1);
console.log([1, , 3, 4][6 - 5] + 1);
console.log("ab"[5] * 2);
var x =
  function() {
    console.log("x");
    return 0;
  };
console.log([[1, x()], [3, 4]][1][1] + 1);
console.log([1, , x()][1] + 1);
console.log([[1, 2], , [3, 4]][1][1] + 1);
```

## prints {"mode":"minify"}: code

```
console.log([[1,2],[3,4]][1][1]+1);console.log([1,,3,4][6-5]+1);console.log("ab"[5]*2);var x=function(){console.log("x");return 0};console.log([[1,x()],[3,4]][1][1]+1);console.log([1,,x()][1]+1);console.log([[1,2],,[3,4]][1][1]+1);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
console.log(5),console.log(NaN),console.log(NaN);var o=function(){return console.log("x"),0};console.log([[1,o()],[3,4]][1][1]+1),console.log(void o()+1),console.log((void 0)[1]+1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(5),console.log(NaN),console.log(NaN);var x=function(){return console.log("x"),0};console.log([[1,x()],[3,4]][1][1]+1),console.log(void x()+1),console.log((void 0)[1]+1);
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
console.log(5),console.log(NaN),console.log(NaN);var x=function(){return console.log("x"),0};console.log([[1,x()],[3,4]][1][1]+1),console.log(void x()+1),console.log((void 0)[1]+1);
```

## prints {"mode":"copy"}: code

```
// Folded: own elements of nested array literals and holes read as `undefined`.
console.log([[1, 2], [3, 4]][1][1] + 1);
console.log([1, , 3, 4][6 - 5] + 1);
console.log("ab"[5] * 2);
var x = function () {
	console.log("x");
	return 0;
};
// Must stay: an element that runs code, and a hole under a nested hole.
console.log([[1, x()], [3, 4]][1][1] + 1);
console.log([1, , x()][1] + 1);
console.log([[1, 2], , [3, 4]][1][1] + 1);

```
