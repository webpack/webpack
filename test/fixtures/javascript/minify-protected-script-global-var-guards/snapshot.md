## tokenizes: tokens

```
var[0,3] name[4,7] ,[7,8] name[9,17] ,[17,18] name[19,28] ;[28,29] name[30,37] .[37,38] name[38,41] ([41,42] name[42,48] .[48,49] name[49,54] ([54,55] name[55,58] )[58,59] ,[59,60] name[61,69] ==/!=/===/!==[70,73] num[74,75] /[76,77] num[78,79] ,[79,80] name[81,90] ==/!=/===/!==[91,94] void[95,99] num[100,101] )[101,102] ;[102,103] ([104,105] function[105,113] ([114,115] name[115,118] ,[118,119] name[120,128] ,[128,129] name[130,139] )[139,140] {[141,142] name[144,151] .[151,152] name[152,155] ([155,156] name[156,159] ,[159,160] name[161,169] ,[169,170] name[171,180] )[180,181] ;[181,182] }[183,184] )[184,185] ([185,186] num[186,188] ,[188,189] num[190,192] ,[192,193] num[194,196] )[196,197] ;[197,198] ([199,200] function[200,208] ([209,210] )[210,211] {[212,213] var[215,218] name[219,222] =[223,224] num[225,227] ,[227,228] name[229,237] =[238,239] num[240,242] ,[242,243] name[244,253] =[254,255] num[256,258] ;[258,259] name[261,268] .[268,269] name[269,272] ([272,273] name[273,276] ,[276,277] name[278,286] ,[286,287] name[288,297] )[297,298] ;[298,299] }[300,301] )[301,302] ([302,303] )[303,304] ;[304,305] {[306,307] name[309,312] name[313,316] =[317,318] num[319,321] ,[321,322] name[323,331] =[332,333] num[334,336] ,[336,337] name[338,347] =[348,349] num[350,352] ;[352,353] name[355,362] .[362,363] name[363,366] ([366,367] name[367,370] ,[370,371] name[372,380] ,[380,381] name[382,391] )[391,392] ;[392,393] }[394,395] function[396,404] name[405,412] ([412,413] )[413,414] {[415,416] name[418,422] ([422,423] string[423,460|424,459]="var NaN=41,Infinity=42,undefined=43" )[460,461] ;[461,462] name[464,471] .[471,472] name[472,475] ([475,476] name[476,479] ,[479,480] name[481,489] ,[489,490] name[491,500] )[500,501] ;[501,502] }[503,504] name[505,512] ([512,513] )[513,514] ;[514,515] var[516,519] name[520,526] =[527,528] {[529,530] name[531,534] :[534,535] num[536,538] ,[538,539] name[540,548] :[548,549] num[550,552] ,[552,553] name[554,563] :[563,564] num[565,567] }[568,569] ;[569,570] with[571,575] ([576,577] name[577,583] )[583,584] {[585,586] name[588,595] .[595,596] name[596,599] ([599,600] name[600,603] ,[603,604] name[605,613] ,[613,614] name[615,624] )[624,625] ;[625,626] var[628,631] name[632,635] =[636,637] num[638,640] ;[640,641] name[643,650] .[650,651] name[651,654] ([654,655] name[655,658] )[658,659] ;[659,660] }[661,662] name[663,670] .[670,671] name[671,674] ([674,675] name[675,681] .[681,682] name[682,685] ,[685,686] name[687,693] .[693,694] name[694,699] ([699,700] name[700,703] )[703,704] )[704,705] ;[705,706] end=707
```

## parses: tree

```
Program[0,707] sourceType="script"
  body[0]: VariableDeclaration[0,29] kind="var"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,7] name="NaN"
    declarations[1]: VariableDeclarator[9,17]
      id: Identifier[9,17] name="Infinity"
    declarations[2]: VariableDeclarator[19,28]
      id: Identifier[19,28] name="undefined"
  body[1]: ExpressionStatement[30,103]
    expression: CallExpression[30,102]
      callee: MemberExpression[30,41]
        object: Identifier[30,37] name="console"
        property: Identifier[38,41] name="log"
      arguments[0]: CallExpression[42,59]
        callee: MemberExpression[42,54]
          object: Identifier[42,48] name="Number"
          property: Identifier[49,54] name="isNaN"
        arguments: Identifier[55,58] name="NaN"
      arguments[1]: BinaryExpression[61,79] operator="==="
        left: Identifier[61,69] name="Infinity"
        right: BinaryExpression[74,79] operator="/"
          left: Literal[74,75] value=1 raw="1"
          right: Literal[78,79] value=0 raw="0"
      arguments[2]: BinaryExpression[81,101] operator="==="
        left: Identifier[81,90] name="undefined"
        right: UnaryExpression[95,101] prefix operator="void"
          argument: Literal[100,101] value=0 raw="0"
  body[2]: ExpressionStatement[104,198]
    expression: CallExpression[104,197]
      callee: FunctionExpression[105,184]
        params[0]: Identifier[115,118] name="NaN"
        params[1]: Identifier[120,128] name="Infinity"
        params[2]: Identifier[130,139] name="undefined"
        body: BlockStatement[141,184]
          body: ExpressionStatement[144,182]
            expression: CallExpression[144,181]
              callee: MemberExpression[144,155]
                object: Identifier[144,151] name="console"
                property: Identifier[152,155] name="log"
              arguments[0]: Identifier[156,159] name="NaN"
              arguments[1]: Identifier[161,169] name="Infinity"
              arguments[2]: Identifier[171,180] name="undefined"
      arguments[0]: Literal[186,188] value=11 raw="11"
      arguments[1]: Literal[190,192] value=12 raw="12"
      arguments[2]: Literal[194,196] value=13 raw="13"
  body[3]: ExpressionStatement[199,305]
    expression: CallExpression[199,304]
      callee: FunctionExpression[200,301]
        body: BlockStatement[212,301]
          body[0]: VariableDeclaration[215,259] kind="var"
            declarations[0]: VariableDeclarator[219,227]
              id: Identifier[219,222] name="NaN"
              init: Literal[225,227] value=21 raw="21"
            declarations[1]: VariableDeclarator[229,242]
              id: Identifier[229,237] name="Infinity"
              init: Literal[240,242] value=22 raw="22"
            declarations[2]: VariableDeclarator[244,258]
              id: Identifier[244,253] name="undefined"
              init: Literal[256,258] value=23 raw="23"
          body[1]: ExpressionStatement[261,299]
            expression: CallExpression[261,298]
              callee: MemberExpression[261,272]
                object: Identifier[261,268] name="console"
                property: Identifier[269,272] name="log"
              arguments[0]: Identifier[273,276] name="NaN"
              arguments[1]: Identifier[278,286] name="Infinity"
              arguments[2]: Identifier[288,297] name="undefined"
  body[4]: BlockStatement[306,395]
    body[0]: VariableDeclaration[309,353] kind="let"
      declarations[0]: VariableDeclarator[313,321]
        id: Identifier[313,316] name="NaN"
        init: Literal[319,321] value=31 raw="31"
      declarations[1]: VariableDeclarator[323,336]
        id: Identifier[323,331] name="Infinity"
        init: Literal[334,336] value=32 raw="32"
      declarations[2]: VariableDeclarator[338,352]
        id: Identifier[338,347] name="undefined"
        init: Literal[350,352] value=33 raw="33"
    body[1]: ExpressionStatement[355,393]
      expression: CallExpression[355,392]
        callee: MemberExpression[355,366]
          object: Identifier[355,362] name="console"
          property: Identifier[363,366] name="log"
        arguments[0]: Identifier[367,370] name="NaN"
        arguments[1]: Identifier[372,380] name="Infinity"
        arguments[2]: Identifier[382,391] name="undefined"
  body[5]: FunctionDeclaration[396,504]
    id: Identifier[405,412] name="dynamic"
    body: BlockStatement[415,504]
      body[0]: ExpressionStatement[418,462]
        expression: CallExpression[418,461]
          callee: Identifier[418,422] name="eval"
          arguments: Literal[423,460] value="var NaN=41,Infinity=42,undefined=43" raw="\"var NaN=41,Infinity=42,undefined=43\""
      body[1]: ExpressionStatement[464,502]
        expression: CallExpression[464,501]
          callee: MemberExpression[464,475]
            object: Identifier[464,471] name="console"
            property: Identifier[472,475] name="log"
          arguments[0]: Identifier[476,479] name="NaN"
          arguments[1]: Identifier[481,489] name="Infinity"
          arguments[2]: Identifier[491,500] name="undefined"
  body[6]: ExpressionStatement[505,515]
    expression: CallExpression[505,514]
      callee: Identifier[505,512] name="dynamic"
  body[7]: VariableDeclaration[516,570] kind="var"
    declarations: VariableDeclarator[520,569]
      id: Identifier[520,526] name="holder"
      init: ObjectExpression[529,569]
        properties[0]: Property[531,538] kind="init"
          key: Identifier[531,534] name="NaN"
          value: Literal[536,538] value=51 raw="51"
        properties[1]: Property[540,552] kind="init"
          key: Identifier[540,548] name="Infinity"
          value: Literal[550,552] value=52 raw="52"
        properties[2]: Property[554,567] kind="init"
          key: Identifier[554,563] name="undefined"
          value: Literal[565,567] value=53 raw="53"
  body[8]: WithStatement[571,662]
    object: Identifier[577,583] name="holder"
    body: BlockStatement[585,662]
      body[0]: ExpressionStatement[588,626]
        expression: CallExpression[588,625]
          callee: MemberExpression[588,599]
            object: Identifier[588,595] name="console"
            property: Identifier[596,599] name="log"
          arguments[0]: Identifier[600,603] name="NaN"
          arguments[1]: Identifier[605,613] name="Infinity"
          arguments[2]: Identifier[615,624] name="undefined"
      body[1]: VariableDeclaration[628,641] kind="var"
        declarations: VariableDeclarator[632,640]
          id: Identifier[632,635] name="NaN"
          init: Literal[638,640] value=61 raw="61"
      body[2]: ExpressionStatement[643,660]
        expression: CallExpression[643,659]
          callee: MemberExpression[643,654]
            object: Identifier[643,650] name="console"
            property: Identifier[651,654] name="log"
          arguments: Identifier[655,658] name="NaN"
  body[9]: ExpressionStatement[663,706]
    expression: CallExpression[663,705]
      callee: MemberExpression[663,674]
        object: Identifier[663,670] name="console"
        property: Identifier[671,674] name="log"
      arguments[0]: MemberExpression[675,685]
        object: Identifier[675,681] name="holder"
        property: Identifier[682,685] name="NaN"
      arguments[1]: CallExpression[687,704]
        callee: MemberExpression[687,699]
          object: Identifier[687,693] name="Number"
          property: Identifier[694,699] name="isNaN"
        arguments: Identifier[700,703] name="NaN"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (20:0)
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"evaluate":true},"mangle":false}: code

```
var NaN,Infinity,undefined;console.log(Number.isNaN(NaN),Infinity===1/0,undefined===void 0);console.log(11,12,13);console.log(21,22,23);console.log(31,32,33);function dynamic(){eval("var NaN=41,Infinity=42,undefined=43");console.log(NaN,Infinity,undefined)}dynamic();var holder={NaN:51,Infinity:52,undefined:53};with(holder){console.log(NaN,Infinity,undefined);var NaN=61;console.log(NaN)}console.log(holder.NaN,Number.isNaN(NaN));
```
