## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] return[20,26] [[27,28] +/-[28,29] name[29,30] +/-[31,32] num[33,34] ,[34,35] string[36,38|37,37]="" ,[38,39] +/-[40,41] name[41,42] +/-[43,44] num[45,46] ,[46,47] string[48,51|49,50]="z" ][51,52] .[52,53] name[53,57] ([57,58] string[58,60|59,59]="" )[60,61] +/-[62,63] [[64,65] name[65,66] +/-[67,68] string[69,72|70,71]="a" ,[72,73] +/-[74,75] name[75,76] ][76,77] .[77,78] name[78,82] ([82,83] string[83,86|84,85]="-" )[86,87] +/-[88,89] [[90,91] string[91,94|92,93]="q" ,[94,95] name[96,97] *[98,99] num[100,101] ][101,102] .[102,103] name[103,107] ([107,108] string[108,110|109,109]="" )[110,111] ;[111,112] }[113,114] function[115,123] name[124,125] ([125,126] name[126,127] ,[127,128] name[129,130] )[130,131] {[132,133] return[135,141] [[142,143] name[143,144] ,[144,145] num[146,147] ][147,148] .[148,149] name[149,153] ([153,154] string[154,156|155,155]="" )[156,157] +/-[158,159] [[160,161] !/~[161,162] ([162,163] name[163,164] ||[165,167] name[168,169] )[169,170] ][170,171] .[171,172] name[172,176] ([176,177] string[177,179|178,178]="" )[179,180] +/-[181,182] [[183,184] name[184,185] +/-[186,187] string[188,191|189,190]="a" ,[191,192] num[193,194] ][194,195] .[195,196] name[196,200] ([200,201] string[201,203|202,202]="" )[203,204] .[204,205] name[205,211] +/-[212,213] [[214,215] +/-[215,216] name[216,217] ][217,218] .[218,219] name[219,223] ([223,224] string[224,226|225,225]="" )[226,227] ;[227,228] }[229,230] function[231,239] name[240,241] ([241,242] name[242,243] ,[243,244] name[245,246] )[246,247] {[248,249] return[251,257] [[258,259] num[259,260] /[261,262] num[263,264] ,[264,265] string[266,268|267,267]="" +/-[269,270] name[271,272] ][272,273] .[273,274] name[274,278] ([278,279] string[279,281|280,280]="" )[281,282] +/-[283,284] [[285,286] name[286,287] *[288,289] num[290,291] ,[291,292] string[293,295|294,294]="" +/-[296,297] name[298,299] ][299,300] .[300,301] name[301,305] ([305,306] string[306,308|307,307]="" )[308,309] +/-[310,311] [[312,313] name[313,314] +/-[315,316] string[317,320|318,319]="a" ,[320,321] string[322,325|323,324]="\"" ][325,326] .[326,327] name[327,331] ([331,332] string[332,334|333,333]="" )[334,335] +/-[336,337] [[338,339] name[339,340] </>/<=/>=[341,342] name[343,344] ,[344,345] name[346,347] ][347,348] .[348,349] name[349,353] ([353,354] string[354,356|355,355]="" )[356,357] ;[357,358] }[359,360] name[361,368] .[368,369] name[369,372] ([372,373] name[373,374] ([374,375] num[375,376] ,[376,377] num[378,379] )[379,380] ,[380,381] name[382,383] ([383,384] num[384,385] ,[385,386] num[387,388] )[388,389] ,[389,390] name[391,392] ([392,393] num[393,394] ,[394,395] num[396,397] )[397,398] )[398,399] ;[399,400] end=401
```

## parses: tree

```
Program[0,401] sourceType="module"
  body[0]: FunctionDeclaration[0,114]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[14,15] name="y"
    body: BlockStatement[17,114]
      body: ReturnStatement[20,112]
        argument: BinaryExpression[27,111] operator="+"
          left: BinaryExpression[27,87] operator="+"
            left: CallExpression[27,61]
              callee: MemberExpression[27,57]
                object: ArrayExpression[27,52]
                  elements[0]: BinaryExpression[28,34] operator="+"
                    left: UnaryExpression[28,30] prefix operator="+"
                      argument: Identifier[29,30] name="x"
                    right: Literal[33,34] value=1 raw="1"
                  elements[1]: Literal[36,38] raw="\"\""
                  elements[2]: BinaryExpression[40,46] operator="+"
                    left: UnaryExpression[40,42] prefix operator="+"
                      argument: Identifier[41,42] name="y"
                    right: Literal[45,46] value=2 raw="2"
                  elements[3]: Literal[48,51] value="z" raw="\"z\""
                property: Identifier[53,57] name="join"
              arguments: Literal[58,60] raw="\"\""
            right: CallExpression[64,87]
              callee: MemberExpression[64,82]
                object: ArrayExpression[64,77]
                  elements[0]: BinaryExpression[65,72] operator="+"
                    left: Identifier[65,66] name="x"
                    right: Literal[69,72] value="a" raw="\"a\""
                  elements[1]: UnaryExpression[74,76] prefix operator="-"
                    argument: Identifier[75,76] name="y"
                property: Identifier[78,82] name="join"
              arguments: Literal[83,86] value="-" raw="\"-\""
          right: CallExpression[90,111]
            callee: MemberExpression[90,107]
              object: ArrayExpression[90,102]
                elements[0]: Literal[91,94] value="q" raw="\"q\""
                elements[1]: BinaryExpression[96,101] operator="*"
                  left: Identifier[96,97] name="y"
                  right: Literal[100,101] value=2 raw="2"
              property: Identifier[103,107] name="join"
            arguments: Literal[108,110] raw="\"\""
  body[1]: FunctionDeclaration[115,230]
    id: Identifier[124,125] name="g"
    params[0]: Identifier[126,127] name="x"
    params[1]: Identifier[129,130] name="y"
    body: BlockStatement[132,230]
      body: ReturnStatement[135,228]
        argument: BinaryExpression[142,227] operator="+"
          left: BinaryExpression[142,211] operator="+"
            left: BinaryExpression[142,180] operator="+"
              left: CallExpression[142,157]
                callee: MemberExpression[142,153]
                  object: ArrayExpression[142,148]
                    elements[0]: Identifier[143,144] name="x"
                    elements[1]: Literal[146,147] value=1 raw="1"
                  property: Identifier[149,153] name="join"
                arguments: Literal[154,156] raw="\"\""
              right: CallExpression[160,180]
                callee: MemberExpression[160,176]
                  object: ArrayExpression[160,171]
                    elements: UnaryExpression[161,170] prefix operator="!"
                      argument: LogicalExpression[163,169] operator="||"
                        left: Identifier[163,164] name="x"
                        right: Identifier[168,169] name="y"
                  property: Identifier[172,176] name="join"
                arguments: Literal[177,179] raw="\"\""
            right: MemberExpression[183,211]
              object: CallExpression[183,204]
                callee: MemberExpression[183,200]
                  object: ArrayExpression[183,195]
                    elements[0]: BinaryExpression[184,191] operator="+"
                      left: Identifier[184,185] name="x"
                      right: Literal[188,191] value="a" raw="\"a\""
                    elements[1]: Literal[193,194] value=1 raw="1"
                  property: Identifier[196,200] name="join"
                arguments: Literal[201,203] raw="\"\""
              property: Identifier[205,211] name="length"
          right: CallExpression[214,227]
            callee: MemberExpression[214,223]
              object: ArrayExpression[214,218]
                elements: UnaryExpression[215,217] prefix operator="+"
                  argument: Identifier[216,217] name="x"
              property: Identifier[219,223] name="join"
            arguments: Literal[224,226] raw="\"\""
  body[2]: FunctionDeclaration[231,360]
    id: Identifier[240,241] name="h"
    params[0]: Identifier[242,243] name="x"
    params[1]: Identifier[245,246] name="y"
    body: BlockStatement[248,360]
      body: ReturnStatement[251,358]
        argument: BinaryExpression[258,357] operator="+"
          left: BinaryExpression[258,335] operator="+"
            left: BinaryExpression[258,309] operator="+"
              left: CallExpression[258,282]
                callee: MemberExpression[258,278]
                  object: ArrayExpression[258,273]
                    elements[0]: BinaryExpression[259,264] operator="/"
                      left: Literal[259,260] value=1 raw="1"
                      right: Literal[263,264] value=0 raw="0"
                    elements[1]: BinaryExpression[266,272] operator="+"
                      left: Literal[266,268] raw="\"\""
                      right: Identifier[271,272] name="y"
                  property: Identifier[274,278] name="join"
                arguments: Literal[279,281] raw="\"\""
              right: CallExpression[285,309]
                callee: MemberExpression[285,305]
                  object: ArrayExpression[285,300]
                    elements[0]: BinaryExpression[286,291] operator="*"
                      left: Identifier[286,287] name="x"
                      right: Literal[290,291] value=1 raw="1"
                    elements[1]: BinaryExpression[293,299] operator="+"
                      left: Literal[293,295] raw="\"\""
                      right: Identifier[298,299] name="y"
                  property: Identifier[301,305] name="join"
                arguments: Literal[306,308] raw="\"\""
            right: CallExpression[312,335]
              callee: MemberExpression[312,331]
                object: ArrayExpression[312,326]
                  elements[0]: BinaryExpression[313,320] operator="+"
                    left: Identifier[313,314] name="x"
                    right: Literal[317,320] value="a" raw="\"a\""
                  elements[1]: Literal[322,325] value="\"" raw="'\"'"
                property: Identifier[327,331] name="join"
              arguments: Literal[332,334] raw="\"\""
          right: CallExpression[338,357]
            callee: MemberExpression[338,353]
              object: ArrayExpression[338,348]
                elements[0]: BinaryExpression[339,344] operator="<"
                  left: Identifier[339,340] name="x"
                  right: Identifier[343,344] name="y"
                elements[1]: Identifier[346,347] name="y"
              property: Identifier[349,353] name="join"
            arguments: Literal[354,356] raw="\"\""
  body[3]: ExpressionStatement[361,400]
    expression: CallExpression[361,399]
      callee: MemberExpression[361,372]
        object: Identifier[361,368] name="console"
        property: Identifier[369,372] name="log"
      arguments[0]: CallExpression[373,380]
        callee: Identifier[373,374] name="f"
        arguments[0]: Literal[375,376] value=1 raw="1"
        arguments[1]: Literal[378,379] value=2 raw="2"
      arguments[1]: CallExpression[382,389]
        callee: Identifier[382,383] name="g"
        arguments[0]: Literal[384,385] value=3 raw="3"
        arguments[1]: Literal[387,388] value=4 raw="4"
      arguments[2]: CallExpression[391,398]
        callee: Identifier[391,392] name="h"
        arguments[0]: Literal[393,394] value=5 raw="5"
        arguments[1]: Literal[396,397] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
function f(x, y) {
  return [+x + 1, "", +y + 2, "z"].join("") + [x + "a", -y].join("-") +
    ["q", y * 2].join("");
}
function g(x, y) {
  return [x, 1].join("") + [!(x || y)].join("") + [x + "a", 1].join("").length +
    [+x].join("");
}
function h(x, y) {
  return [1 / 0, "" + y].join("") + [x * 1, "" + y].join("") +
    [x + "a", '"'].join("") +
    [x < y, y].join("");
}
console.log(f(1, 2), g(3, 4), h(5, 6));
```

## prints {"mode":"minify"}: code

```
function f(x,y){return[+x+1,"",+y+2,"z"].join("")+[x+"a",-y].join("-")+["q",y*2].join("")}function g(x,y){return[x,1].join("")+[!(x||y)].join("")+[x+"a",1].join("").length+[+x].join("")}function h(x,y){return[1/0,""+y].join("")+[x*1,""+y].join("")+[x+"a",'"'].join("")+[x<y,y].join("")}console.log(f(1,2),g(3,4),h(5,6));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,y){return+x+1+""+(+y+2)+"z"+(x+"a-"+-y)+("q"+y*2)}function g(x,y){return[x,1].join("")+[!x&&!y].join("")+(x+"a1").length+(+x+"")}function h(x,y){return"Infinity"+y+(x*1+(""+y))+[x+"a",'"'].join("")+[x<y,y].join("")}console.log(f(1,2),g(3,4),h(5,6));
```

## prints {"mode":"copy"}: code

```
function f(x, y) {
	return [+x + 1, "", +y + 2, "z"].join("") + [x + "a", -y].join("-") + ["q", y * 2].join("");
}
function g(x, y) {
	return [x, 1].join("") + [!(x || y)].join("") + [x + "a", 1].join("").length + [+x].join("");
}
function h(x, y) {
	return [1 / 0, "" + y].join("") + [x * 1, "" + y].join("") + [x + "a", '"'].join("") + [x < y, y].join("");
}
console.log(f(1, 2), g(3, 4), h(5, 6));

```
