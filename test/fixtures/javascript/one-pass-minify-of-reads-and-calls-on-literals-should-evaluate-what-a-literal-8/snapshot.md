## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] +/-[22,23] name[23,24] +/-[24,25] num[25,26] +/-[26,27] string[27,29|28,28]="" +/-[29,30] ([30,31] +/-[31,32] name[32,33] +/-[33,34] num[34,35] )[35,36] +/-[36,37] string[37,40|38,39]="z" +/-[40,41] ([41,42] name[42,43] +/-[43,44] string[44,48|45,47]="a-" +/-[48,49] +/-[49,50] name[50,51] )[51,52] +/-[52,53] ([53,54] string[54,57|55,56]="q" +/-[57,58] name[58,59] *[59,60] num[60,61] )[61,62] }[62,63] function[63,71] name[72,73] ([73,74] name[74,75] ,[75,76] name[76,77] )[77,78] {[78,79] return[79,85] [[85,86] name[86,87] ,[87,88] num[88,89] ][89,90] .[90,91] name[91,95] ([95,96] string[96,98|97,97]="" )[98,99] +/-[99,100] [[100,101] !/~[101,102] name[102,103] &&[103,105] !/~[105,106] name[106,107] ][107,108] .[108,109] name[109,113] ([113,114] string[114,116|115,115]="" )[116,117] +/-[117,118] ([118,119] name[119,120] +/-[120,121] string[121,125|122,124]="a1" )[125,126] .[126,127] name[127,133] +/-[133,134] ([134,135] +/-[135,136] name[136,137] +/-[137,138] string[138,140|139,139]="" )[140,141] }[141,142] function[142,150] name[151,152] ([152,153] name[153,154] ,[154,155] name[155,156] )[156,157] {[157,158] return[158,164] string[164,174|165,173]="Infinity" +/-[174,175] name[175,176] +/-[176,177] ([177,178] name[178,179] *[179,180] num[180,181] +/-[181,182] ([182,183] string[183,185|184,184]="" +/-[185,186] name[186,187] )[187,188] )[188,189] +/-[189,190] [[190,191] name[191,192] +/-[192,193] string[193,196|194,195]="a" ,[196,197] string[197,200|198,199]="\"" ][200,201] .[201,202] name[202,206] ([206,207] string[207,209|208,208]="" )[209,210] +/-[210,211] [[211,212] name[212,213] </>/<=/>=[213,214] name[214,215] ,[215,216] name[216,217] ][217,218] .[218,219] name[219,223] ([223,224] string[224,226|225,225]="" )[226,227] }[227,228] name[228,235] .[235,236] name[236,239] ([239,240] name[240,241] ([241,242] num[242,243] ,[243,244] num[244,245] )[245,246] ,[246,247] name[247,248] ([248,249] num[249,250] ,[250,251] num[251,252] )[252,253] ,[253,254] name[254,255] ([255,256] num[256,257] ,[257,258] num[258,259] )[259,260] )[260,261] ;[261,262] end=262
```

## parses: tree

```
Program[0,262] sourceType="module"
  body[0]: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    body: BlockStatement[15,63]
      body: ReturnStatement[16,62]
        argument: BinaryExpression[22,62] operator="+"
          left: BinaryExpression[22,52] operator="+"
            left: BinaryExpression[22,40] operator="+"
              left: BinaryExpression[22,36] operator="+"
                left: BinaryExpression[22,29] operator="+"
                  left: BinaryExpression[22,26] operator="+"
                    left: UnaryExpression[22,24] prefix operator="+"
                      argument: Identifier[23,24] name="x"
                    right: Literal[25,26] value=1 raw="1"
                  right: Literal[27,29] raw="\"\""
                right: BinaryExpression[31,35] operator="+"
                  left: UnaryExpression[31,33] prefix operator="+"
                    argument: Identifier[32,33] name="y"
                  right: Literal[34,35] value=2 raw="2"
              right: Literal[37,40] value="z" raw="\"z\""
            right: BinaryExpression[42,51] operator="+"
              left: BinaryExpression[42,48] operator="+"
                left: Identifier[42,43] name="x"
                right: Literal[44,48] value="a-" raw="\"a-\""
              right: UnaryExpression[49,51] prefix operator="-"
                argument: Identifier[50,51] name="y"
          right: BinaryExpression[54,61] operator="+"
            left: Literal[54,57] value="q" raw="\"q\""
            right: BinaryExpression[58,61] operator="*"
              left: Identifier[58,59] name="y"
              right: Literal[60,61] value=2 raw="2"
  body[1]: FunctionDeclaration[63,142]
    id: Identifier[72,73] name="g"
    params[0]: Identifier[74,75] name="x"
    params[1]: Identifier[76,77] name="y"
    body: BlockStatement[78,142]
      body: ReturnStatement[79,141]
        argument: BinaryExpression[85,141] operator="+"
          left: BinaryExpression[85,133] operator="+"
            left: BinaryExpression[85,117] operator="+"
              left: CallExpression[85,99]
                callee: MemberExpression[85,95]
                  object: ArrayExpression[85,90]
                    elements[0]: Identifier[86,87] name="x"
                    elements[1]: Literal[88,89] value=1 raw="1"
                  property: Identifier[91,95] name="join"
                arguments: Literal[96,98] raw="\"\""
              right: CallExpression[100,117]
                callee: MemberExpression[100,113]
                  object: ArrayExpression[100,108]
                    elements: LogicalExpression[101,107] operator="&&"
                      left: UnaryExpression[101,103] prefix operator="!"
                        argument: Identifier[102,103] name="x"
                      right: UnaryExpression[105,107] prefix operator="!"
                        argument: Identifier[106,107] name="y"
                  property: Identifier[109,113] name="join"
                arguments: Literal[114,116] raw="\"\""
            right: MemberExpression[118,133]
              object: BinaryExpression[119,125] operator="+"
                left: Identifier[119,120] name="x"
                right: Literal[121,125] value="a1" raw="\"a1\""
              property: Identifier[127,133] name="length"
          right: BinaryExpression[135,140] operator="+"
            left: UnaryExpression[135,137] prefix operator="+"
              argument: Identifier[136,137] name="x"
            right: Literal[138,140] raw="\"\""
  body[2]: FunctionDeclaration[142,228]
    id: Identifier[151,152] name="h"
    params[0]: Identifier[153,154] name="x"
    params[1]: Identifier[155,156] name="y"
    body: BlockStatement[157,228]
      body: ReturnStatement[158,227]
        argument: BinaryExpression[164,227] operator="+"
          left: BinaryExpression[164,210] operator="+"
            left: BinaryExpression[164,189] operator="+"
              left: BinaryExpression[164,176] operator="+"
                left: Literal[164,174] value="Infinity" raw="\"Infinity\""
                right: Identifier[175,176] name="y"
              right: BinaryExpression[178,188] operator="+"
                left: BinaryExpression[178,181] operator="*"
                  left: Identifier[178,179] name="x"
                  right: Literal[180,181] value=1 raw="1"
                right: BinaryExpression[183,187] operator="+"
                  left: Literal[183,185] raw="\"\""
                  right: Identifier[186,187] name="y"
            right: CallExpression[190,210]
              callee: MemberExpression[190,206]
                object: ArrayExpression[190,201]
                  elements[0]: BinaryExpression[191,196] operator="+"
                    left: Identifier[191,192] name="x"
                    right: Literal[193,196] value="a" raw="\"a\""
                  elements[1]: Literal[197,200] value="\"" raw="'\"'"
                property: Identifier[202,206] name="join"
              arguments: Literal[207,209] raw="\"\""
          right: CallExpression[211,227]
            callee: MemberExpression[211,223]
              object: ArrayExpression[211,218]
                elements[0]: BinaryExpression[212,215] operator="<"
                  left: Identifier[212,213] name="x"
                  right: Identifier[214,215] name="y"
                elements[1]: Identifier[216,217] name="y"
              property: Identifier[219,223] name="join"
            arguments: Literal[224,226] raw="\"\""
  body[3]: ExpressionStatement[228,262]
    expression: CallExpression[228,261]
      callee: MemberExpression[228,239]
        object: Identifier[228,235] name="console"
        property: Identifier[236,239] name="log"
      arguments[0]: CallExpression[240,246]
        callee: Identifier[240,241] name="f"
        arguments[0]: Literal[242,243] value=1 raw="1"
        arguments[1]: Literal[244,245] value=2 raw="2"
      arguments[1]: CallExpression[247,253]
        callee: Identifier[247,248] name="g"
        arguments[0]: Literal[249,250] value=3 raw="3"
        arguments[1]: Literal[251,252] value=4 raw="4"
      arguments[2]: CallExpression[254,260]
        callee: Identifier[254,255] name="h"
        arguments[0]: Literal[256,257] value=5 raw="5"
        arguments[1]: Literal[258,259] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
function f(x, y) {
  return +x + 1 + "" + (+y + 2) + "z" + (x + "a-" + -y) + ("q" + y * 2);
}
function g(x, y) {
  return [x, 1].join("") + [!x && !y].join("") + (x + "a1").length + (+x + "");
}
function h(x, y) {
  return "Infinity" + y + (x * 1 + ("" + y)) + [x + "a", '"'].join("") +
    [x < y, y].join("");
}
console.log(f(1, 2), g(3, 4), h(5, 6));
```

## prints {"mode":"minify"}: code

```
function f(x,y){return+x+1+""+(+y+2)+"z"+(x+"a-"+-y)+("q"+y*2)}function g(x,y){return[x,1].join("")+[!x&&!y].join("")+(x+"a1").length+(+x+"")}function h(x,y){return"Infinity"+y+(x*1+(""+y))+[x+"a",'"'].join("")+[x<y,y].join("")}console.log(f(1,2),g(3,4),h(5,6));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,y){return+x+1+""+(+y+2)+"z"+(x+"a-"+-y)+"q"+y*2}function g(x,y){return[x,1].join("")+[!x&&!y].join("")+(x+"a1").length+(+x+"")}function h(x,y){return"Infinity"+y+(x*1+(""+y))+[x+"a",'"'].join("")+[x<y,y].join("")}console.log(f(1,2),g(3,4),h(5,6));
```

## prints {"mode":"copy"}: code

```
function f(x,y){return+x+1+""+(+y+2)+"z"+(x+"a-"+-y)+("q"+y*2)}function g(x,y){return[x,1].join("")+[!x&&!y].join("")+(x+"a1").length+(+x+"")}function h(x,y){return"Infinity"+y+(x*1+(""+y))+[x+"a",'"'].join("")+[x<y,y].join("")}console.log(f(1,2),g(3,4),h(5,6));
```
