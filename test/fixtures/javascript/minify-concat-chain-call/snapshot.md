## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] string[13,21|14,20]="before" ;[21,22] var[23,26] name[27,31] =[32,33] {[34,35] name[37,45] ([45,46] )[46,47] {[48,49] name[52,59] .[59,60] name[60,63] ([63,64] string[64,75|65,74]="converted" )[75,76] ;[76,77] name[80,86] =[87,88] string[89,96|90,95]="after" ;[96,97] return[100,106] string[107,115|108,114]="[loud]" ;[115,116] }[118,119] }[120,121] ;[121,122] function[123,131] name[132,137] ([137,138] name[138,139] ,[139,140] name[141,142] ,[142,143] name[144,145] ,[145,146] name[147,148] ,[148,149] name[150,151] )[151,152] {[153,154] return[156,162] string[163,165|164,164]="" .[165,166] name[166,172] ([172,173] name[173,174] )[174,175] .[175,176] name[176,182] ([182,183] name[183,184] )[184,185] .[185,186] name[186,192] ([192,193] name[193,194] )[194,195] .[195,196] name[196,202] ([202,203] name[203,204] )[204,205] .[205,206] name[206,212] ([212,213] name[213,214] )[214,215] ;[215,216] }[217,218] function[219,227] name[228,232] ([232,233] name[233,234] ,[234,235] name[236,237] ,[237,238] name[239,240] ,[240,241] name[242,243] )[243,244] {[245,246] return[248,254] string[255,257|256,256]="" .[257,258] name[258,264] ([264,265] name[265,266] )[266,267] .[267,268] name[268,274] ([274,275] name[275,276] )[276,277] .[277,278] name[278,284] ([284,285] name[285,286] )[286,287] .[287,288] name[288,294] ([294,295] name[295,296] )[296,297] ;[297,298] }[299,300] function[301,309] name[310,316] ([316,317] name[317,318] ,[318,319] name[320,321] ,[321,322] name[323,324] ,[324,325] name[326,327] )[327,328] {[329,330] return[332,338] string[339,341|340,340]="" .[341,342] name[342,348] ([348,349] name[349,350] )[350,351] .[351,352] name[352,358] ([358,359] name[359,360] )[360,361] .[361,362] name[362,368] ([368,369] name[369,370] )[370,371] .[371,372] name[372,378] ([378,379] name[379,380] )[380,381] .[381,382] name[382,388] ([388,389] name[389,395] )[395,396] ;[396,397] }[398,399] name[400,407] .[407,408] name[408,411] ([411,412] name[412,418] ([418,419] name[419,423] ,[423,424] num[425,426] ,[426,427] num[428,429] ,[429,430] num[431,432] )[432,433] )[433,434] ;[434,435] name[436,443] .[443,444] name[444,447] ([447,448] name[448,453] ([453,454] name[454,458] ,[458,459] num[460,461] ,[461,462] num[463,464] ,[464,465] num[466,467] ,[467,468] num[469,470] )[470,471] ,[471,472] name[473,477] ([477,478] num[478,479] ,[479,480] num[481,482] ,[482,483] num[484,485] ,[485,486] num[487,488] )[488,489] )[489,490] ;[490,491] end=492
```

## parses: tree

```
Program[0,492] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,10] name="shared"
      init: Literal[13,21] value="before" raw="\"before\""
  body[1]: VariableDeclaration[23,122] kind="var"
    declarations: VariableDeclarator[27,121]
      id: Identifier[27,31] name="loud"
      init: ObjectExpression[34,121]
        properties: Property[37,119] method kind="init"
          key: Identifier[37,45] name="toString"
          value: FunctionExpression[45,119]
            body: BlockStatement[48,119]
              body[0]: ExpressionStatement[52,77]
                expression: CallExpression[52,76]
                  callee: MemberExpression[52,63]
                    object: Identifier[52,59] name="console"
                    property: Identifier[60,63] name="log"
                  arguments: Literal[64,75] value="converted" raw="\"converted\""
              body[1]: ExpressionStatement[80,97]
                expression: AssignmentExpression[80,96] operator="="
                  left: Identifier[80,86] name="shared"
                  right: Literal[89,96] value="after" raw="\"after\""
              body[2]: ReturnStatement[100,116]
                argument: Literal[107,115] value="[loud]" raw="\"[loud]\""
  body[2]: FunctionDeclaration[123,218]
    id: Identifier[132,137] name="names"
    params[0]: Identifier[138,139] name="a"
    params[1]: Identifier[141,142] name="b"
    params[2]: Identifier[144,145] name="c"
    params[3]: Identifier[147,148] name="d"
    params[4]: Identifier[150,151] name="e"
    body: BlockStatement[153,218]
      body: ReturnStatement[156,216]
        argument: CallExpression[163,215]
          callee: MemberExpression[163,212]
            object: CallExpression[163,205]
              callee: MemberExpression[163,202]
                object: CallExpression[163,195]
                  callee: MemberExpression[163,192]
                    object: CallExpression[163,185]
                      callee: MemberExpression[163,182]
                        object: CallExpression[163,175]
                          callee: MemberExpression[163,172]
                            object: Literal[163,165] raw="\"\""
                            property: Identifier[166,172] name="concat"
                          arguments: Identifier[173,174] name="a"
                        property: Identifier[176,182] name="concat"
                      arguments: Identifier[183,184] name="b"
                    property: Identifier[186,192] name="concat"
                  arguments: Identifier[193,194] name="c"
                property: Identifier[196,202] name="concat"
              arguments: Identifier[203,204] name="d"
            property: Identifier[206,212] name="concat"
          arguments: Identifier[213,214] name="e"
  body[3]: FunctionDeclaration[219,300]
    id: Identifier[228,232] name="four"
    params[0]: Identifier[233,234] name="a"
    params[1]: Identifier[236,237] name="b"
    params[2]: Identifier[239,240] name="c"
    params[3]: Identifier[242,243] name="d"
    body: BlockStatement[245,300]
      body: ReturnStatement[248,298]
        argument: CallExpression[255,297]
          callee: MemberExpression[255,294]
            object: CallExpression[255,287]
              callee: MemberExpression[255,284]
                object: CallExpression[255,277]
                  callee: MemberExpression[255,274]
                    object: CallExpression[255,267]
                      callee: MemberExpression[255,264]
                        object: Literal[255,257] raw="\"\""
                        property: Identifier[258,264] name="concat"
                      arguments: Identifier[265,266] name="a"
                    property: Identifier[268,274] name="concat"
                  arguments: Identifier[275,276] name="b"
                property: Identifier[278,284] name="concat"
              arguments: Identifier[285,286] name="c"
            property: Identifier[288,294] name="concat"
          arguments: Identifier[295,296] name="d"
  body[4]: FunctionDeclaration[301,399]
    id: Identifier[310,316] name="global"
    params[0]: Identifier[317,318] name="a"
    params[1]: Identifier[320,321] name="b"
    params[2]: Identifier[323,324] name="c"
    params[3]: Identifier[326,327] name="d"
    body: BlockStatement[329,399]
      body: ReturnStatement[332,397]
        argument: CallExpression[339,396]
          callee: MemberExpression[339,388]
            object: CallExpression[339,381]
              callee: MemberExpression[339,378]
                object: CallExpression[339,371]
                  callee: MemberExpression[339,368]
                    object: CallExpression[339,361]
                      callee: MemberExpression[339,358]
                        object: CallExpression[339,351]
                          callee: MemberExpression[339,348]
                            object: Literal[339,341] raw="\"\""
                            property: Identifier[342,348] name="concat"
                          arguments: Identifier[349,350] name="a"
                        property: Identifier[352,358] name="concat"
                      arguments: Identifier[359,360] name="b"
                    property: Identifier[362,368] name="concat"
                  arguments: Identifier[369,370] name="c"
                property: Identifier[372,378] name="concat"
              arguments: Identifier[379,380] name="d"
            property: Identifier[382,388] name="concat"
          arguments: Identifier[389,395] name="shared"
  body[5]: ExpressionStatement[400,435]
    expression: CallExpression[400,434]
      callee: MemberExpression[400,411]
        object: Identifier[400,407] name="console"
        property: Identifier[408,411] name="log"
      arguments: CallExpression[412,433]
        callee: Identifier[412,418] name="global"
        arguments[0]: Identifier[419,423] name="loud"
        arguments[1]: Literal[425,426] value=1 raw="1"
        arguments[2]: Literal[428,429] value=2 raw="2"
        arguments[3]: Literal[431,432] value=3 raw="3"
  body[6]: ExpressionStatement[436,491]
    expression: CallExpression[436,490]
      callee: MemberExpression[436,447]
        object: Identifier[436,443] name="console"
        property: Identifier[444,447] name="log"
      arguments[0]: CallExpression[448,471]
        callee: Identifier[448,453] name="names"
        arguments[0]: Identifier[454,458] name="loud"
        arguments[1]: Literal[460,461] value=1 raw="1"
        arguments[2]: Literal[463,464] value=2 raw="2"
        arguments[3]: Literal[466,467] value=3 raw="3"
        arguments[4]: Literal[469,470] value=4 raw="4"
      arguments[1]: CallExpression[473,489]
        callee: Identifier[473,477] name="four"
        arguments[0]: Literal[478,479] value=1 raw="1"
        arguments[1]: Literal[481,482] value=2 raw="2"
        arguments[2]: Literal[484,485] value=3 raw="3"
        arguments[3]: Literal[487,488] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
var shared = "before";
var loud =
  {
    toString() {
      console.log("converted");
      shared = "after";
      return "[loud]";
    }
  };
function names(a, b, c, d, e) {
  return "".concat(a).concat(b).concat(c).concat(d).concat(e);
}
function four(a, b, c, d) {
  return "".concat(a).concat(b).concat(c).concat(d);
}
function global(a, b, c, d) {
  return "".concat(a).concat(b).concat(c).concat(d).concat(shared);
}
console.log(global(loud, 1, 2, 3));
console.log(names(loud, 1, 2, 3, 4), four(1, 2, 3, 4));
```

## prints {"mode":"minify"}: code

```
var shared="before";var loud={toString(){console.log("converted");shared="after";return"[loud]"}};function names(a,b,c,d,e){return"".concat(a).concat(b).concat(c).concat(d).concat(e)}function four(a,b,c,d){return"".concat(a).concat(b).concat(c).concat(d)}function global(a,b,c,d){return"".concat(a).concat(b).concat(c).concat(d).concat(shared)}console.log(global(loud,1,2,3));console.log(names(loud,1,2,3,4),four(1,2,3,4));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
var shared=`before`,loud={toString:()=>(console.log(`converted`),shared=`after`,`[loud]`)};function names(a,b,c,d,e){return``.concat(a,b,c,d,e)}function four(a,b,c,d){return`${a}${b}${c}${d}`}function global(a,b,c,d){return`${a}${b}${c}${d}${shared}`}console.log(global(loud,1,2,3)),console.log(names(loud,1,2,3,4),four(1,2,3,4));
```

## prints {"mode":"copy"}: code

```
var shared = "before";
var loud = {
	toString() {
		console.log("converted");
		shared = "after";
		return "[loud]";
	}
};
function names(a, b, c, d, e) {
	return "".concat(a).concat(b).concat(c).concat(d).concat(e);
}
function four(a, b, c, d) {
	return "".concat(a).concat(b).concat(c).concat(d);
}
function global(a, b, c, d) {
	return "".concat(a).concat(b).concat(c).concat(d).concat(shared);
}
console.log(global(loud, 1, 2, 3));
console.log(names(loud, 1, 2, 3, 4), four(1, 2, 3, 4));

```
