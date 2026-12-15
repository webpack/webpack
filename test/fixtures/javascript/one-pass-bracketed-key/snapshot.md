## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] }[14,15] ;[15,16] name[17,23] [[23,24] num[24,25] /[26,27] num[28,29] ][29,30] =[31,32] string[33,43|34,42]="infinity" ;[43,44] name[45,51] [[51,52] +/-[52,53] num[53,54] /[55,56] num[57,58] ][58,59] =[60,61] string[62,81|63,80]="negative infinity" ;[81,82] name[83,89] [[89,90] void[90,94] num[95,96] ][96,97] =[98,99] string[100,111|101,110]="undefined" ;[111,112] name[113,119] [[119,120] num[120,124] ][124,125] =[126,127] string[128,132|129,131]="pi" ;[132,133] name[134,140] [[140,141] +/-[141,142] num[142,145] ][145,146] =[147,148] string[149,164|150,163]="negative half" ;[164,165] name[166,172] [[172,173] num[173,177]=1e+21 ][177,178] =[179,180] string[181,188|182,187]="large" ;[188,189] name[190,197] .[197,198] name[198,201] ([201,202] name[202,208] .[208,209] name[209,217] ,[217,218] name[219,225] [[225,226] string[226,236|227,235]="Infinity" ][236,237] ,[237,238] name[239,245] [[245,246] string[246,257|247,256]="-Infinity" ][257,258] )[258,259] ;[259,260] name[261,268] .[268,269] name[269,272] ([272,273] name[273,279] .[279,280] name[280,289] ,[289,290] name[291,297] [[297,298] string[298,309|299,308]="undefined" ][309,310] )[310,311] ;[311,312] name[313,320] .[320,321] name[321,324] ([324,325] name[325,331] [[331,332] string[332,338|333,337]="3.14" ][338,339] ,[339,340] name[341,347] [[347,348] string[348,354|349,353]="-0.5" ][354,355] ,[355,356] name[357,363] [[363,364] string[364,371|365,370]="1e+21" ][371,372] ,[372,373] name[374,380] [[380,381] string[381,387|382,386]="1e21" ][387,388] )[388,389] ;[389,390] name[391,398] .[398,399] name[399,402] ([402,403] name[403,409] [[409,410] string[410,416|411,415]="0.50" ][416,417] ,[417,418] name[419,425] [[425,426] string[426,430|427,429]="-0" ][430,431] ,[431,432] name[433,439] [[439,440] string[440,444|441,443]="01" ][444,445] )[445,446] ;[446,447] name[448,455] .[455,456] name[456,459] ([459,460] string[460,466|461,465]="text" [[466,467] string[467,478|468,477]="undefined" ][478,479] ,[479,480] string[481,487|482,486]="text" [[487,488] string[488,494|489,493]="3.14" ][494,495] )[495,496] ;[496,497] end=498
```

## parses: tree

```
Program[0,498] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[13,15]
  body[1]: ExpressionStatement[17,44]
    expression: AssignmentExpression[17,43] operator="="
      left: MemberExpression[17,30] computed
        object: Identifier[17,23] name="object"
        property: BinaryExpression[24,29] operator="/"
          left: Literal[24,25] value=1 raw="1"
          right: Literal[28,29] value=0 raw="0"
      right: Literal[33,43] value="infinity" raw="\"infinity\""
  body[2]: ExpressionStatement[45,82]
    expression: AssignmentExpression[45,81] operator="="
      left: MemberExpression[45,59] computed
        object: Identifier[45,51] name="object"
        property: BinaryExpression[52,58] operator="/"
          left: UnaryExpression[52,54] prefix operator="-"
            argument: Literal[53,54] value=1 raw="1"
          right: Literal[57,58] value=0 raw="0"
      right: Literal[62,81] value="negative infinity" raw="\"negative infinity\""
  body[3]: ExpressionStatement[83,112]
    expression: AssignmentExpression[83,111] operator="="
      left: MemberExpression[83,97] computed
        object: Identifier[83,89] name="object"
        property: UnaryExpression[90,96] prefix operator="void"
          argument: Literal[95,96] value=0 raw="0"
      right: Literal[100,111] value="undefined" raw="\"undefined\""
  body[4]: ExpressionStatement[113,133]
    expression: AssignmentExpression[113,132] operator="="
      left: MemberExpression[113,125] computed
        object: Identifier[113,119] name="object"
        property: Literal[120,124] value=3.14 raw="3.14"
      right: Literal[128,132] value="pi" raw="\"pi\""
  body[5]: ExpressionStatement[134,165]
    expression: AssignmentExpression[134,164] operator="="
      left: MemberExpression[134,146] computed
        object: Identifier[134,140] name="object"
        property: UnaryExpression[141,145] prefix operator="-"
          argument: Literal[142,145] value=0.5 raw="0.5"
      right: Literal[149,164] value="negative half" raw="\"negative half\""
  body[6]: ExpressionStatement[166,189]
    expression: AssignmentExpression[166,188] operator="="
      left: MemberExpression[166,178] computed
        object: Identifier[166,172] name="object"
        property: Literal[173,177] value=1e+21 raw="1e21"
      right: Literal[181,188] value="large" raw="\"large\""
  body[7]: ExpressionStatement[190,260]
    expression: CallExpression[190,259]
      callee: MemberExpression[190,201]
        object: Identifier[190,197] name="console"
        property: Identifier[198,201] name="log"
      arguments[0]: MemberExpression[202,217]
        object: Identifier[202,208] name="object"
        property: Identifier[209,217] name="Infinity"
      arguments[1]: MemberExpression[219,237] computed
        object: Identifier[219,225] name="object"
        property: Literal[226,236] value="Infinity" raw="\"Infinity\""
      arguments[2]: MemberExpression[239,258] computed
        object: Identifier[239,245] name="object"
        property: Literal[246,257] value="-Infinity" raw="\"-Infinity\""
  body[8]: ExpressionStatement[261,312]
    expression: CallExpression[261,311]
      callee: MemberExpression[261,272]
        object: Identifier[261,268] name="console"
        property: Identifier[269,272] name="log"
      arguments[0]: MemberExpression[273,289]
        object: Identifier[273,279] name="object"
        property: Identifier[280,289] name="undefined"
      arguments[1]: MemberExpression[291,310] computed
        object: Identifier[291,297] name="object"
        property: Literal[298,309] value="undefined" raw="\"undefined\""
  body[9]: ExpressionStatement[313,390]
    expression: CallExpression[313,389]
      callee: MemberExpression[313,324]
        object: Identifier[313,320] name="console"
        property: Identifier[321,324] name="log"
      arguments[0]: MemberExpression[325,339] computed
        object: Identifier[325,331] name="object"
        property: Literal[332,338] value="3.14" raw="\"3.14\""
      arguments[1]: MemberExpression[341,355] computed
        object: Identifier[341,347] name="object"
        property: Literal[348,354] value="-0.5" raw="\"-0.5\""
      arguments[2]: MemberExpression[357,372] computed
        object: Identifier[357,363] name="object"
        property: Literal[364,371] value="1e+21" raw="\"1e+21\""
      arguments[3]: MemberExpression[374,388] computed
        object: Identifier[374,380] name="object"
        property: Literal[381,387] value="1e21" raw="\"1e21\""
  body[10]: ExpressionStatement[391,447]
    expression: CallExpression[391,446]
      callee: MemberExpression[391,402]
        object: Identifier[391,398] name="console"
        property: Identifier[399,402] name="log"
      arguments[0]: MemberExpression[403,417] computed
        object: Identifier[403,409] name="object"
        property: Literal[410,416] value="0.50" raw="\"0.50\""
      arguments[1]: MemberExpression[419,431] computed
        object: Identifier[419,425] name="object"
        property: Literal[426,430] value="-0" raw="\"-0\""
      arguments[2]: MemberExpression[433,445] computed
        object: Identifier[433,439] name="object"
        property: Literal[440,444] value="01" raw="\"01\""
  body[11]: ExpressionStatement[448,497]
    expression: CallExpression[448,496]
      callee: MemberExpression[448,459]
        object: Identifier[448,455] name="console"
        property: Identifier[456,459] name="log"
      arguments[0]: MemberExpression[460,479] computed
        object: Literal[460,466] value="text" raw="\"text\""
        property: Literal[467,478] value="undefined" raw="\"undefined\""
      arguments[1]: MemberExpression[481,495] computed
        object: Literal[481,487] value="text" raw="\"text\""
        property: Literal[488,494] value="3.14" raw="\"3.14\""
```

## prints {"mode":"beautify"}: code

```
var object = {};
object[1 / 0] = "infinity";
object[-1 / 0] = "negative infinity";
object[void 0] = "undefined";
object[3.14] = "pi";
object[-.5] = "negative half";
object[1e21] = "large";
console.log(object.Infinity, object["Infinity"], object["-Infinity"]);
console.log(object.undefined, object["undefined"]);
console.log(object["3.14"], object["-0.5"], object["1e+21"], object["1e21"]);
console.log(object["0.50"], object["-0"], object["01"]);
console.log("text"["undefined"], "text"["3.14"]);
```

## prints {"mode":"minify"}: code

```
var object={};object[1/0]="infinity";object[-1/0]="negative infinity";object[void 0]="undefined";object[3.14]="pi";object[-.5]="negative half";object[1e21]="large";console.log(object.Infinity,object["Infinity"],object["-Infinity"]);console.log(object.undefined,object["undefined"]);console.log(object["3.14"],object["-0.5"],object["1e+21"],object["1e21"]);console.log(object["0.50"],object["-0"],object["01"]);console.log("text"["undefined"],"text"["3.14"]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var object={[1/0]:"infinity"};object[-1/0]="negative infinity",object[void 0]="undefined",object[3.14]="pi",object[-.5]="negative half",object[1e21]="large",console.log(object[1/0],object[1/0],object[-1/0]),console.log(object[void 0],object[void 0]),console.log(object[3.14],object[-.5],object[1e21],object["1e21"]),console.log(object["0.50"],object["-0"],object["01"]),console.log("text"[void 0],void 0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var object={};object[1/0]="infinity",object[-1/0]="negative infinity",object[void 0]="undefined",object[3.14]="pi",object[-.5]="negative half",object[1e21]="large",console.log(object[1/0],object[1/0],object[-1/0]),console.log(object[void 0],object[void 0]),console.log(object[3.14],object[-.5],object[1e21],object["1e21"]),console.log(object["0.50"],object["-0"],object["01"]),console.log("text"[void 0],void 0);
```

## prints {"mode":"copy"}: code

```
var object = {};
object[1 / 0] = "infinity";
object[-1 / 0] = "negative infinity";
object[void 0] = "undefined";
object[3.14] = "pi";
object[-0.5] = "negative half";
object[1e21] = "large";
console.log(object.Infinity, object["Infinity"], object["-Infinity"]);
console.log(object.undefined, object["undefined"]);
console.log(object["3.14"], object["-0.5"], object["1e+21"], object["1e21"]);
console.log(object["0.50"], object["-0"], object["01"]);
console.log("text"["undefined"], "text"["3.14"]);

```
