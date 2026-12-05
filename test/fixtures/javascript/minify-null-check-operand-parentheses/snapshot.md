## tokenizes: tokens

```
function[0,8] name[9,22] ([22,23] name[23,28] ,[28,29] name[30,35] )[35,36] {[37,38] return[40,46] ([47,48] name[48,53] ==/!=/===/!==[54,57] null[58,62] ||[63,65] name[66,71] ==/!=/===/!==[72,75] name[76,85] )[85,86] &&[87,89] name[90,95] ;[95,96] }[97,98] function[99,107] name[108,120] ([120,121] name[121,126] ,[126,127] name[128,133] )[133,134] {[135,136] return[138,144] name[145,150] ||[151,153] ([154,155] name[155,160] ==/!=/===/!==[161,164] null[165,169] &&[170,172] name[173,178] ==/!=/===/!==[179,182] void[183,187] num[188,189] )[189,190] ;[190,191] }[192,193] function[194,202] name[203,214] ([214,215] name[215,220] ,[220,221] name[222,227] )[227,228] {[229,230] return[232,238] ([239,240] ([243,244] name[244,249] ==/!=/===/!==[250,253] null[254,258] ||[259,261] typeof[262,268] name[269,274] ==/!=/===/!==[275,278] string[279,290|280,289]="undefined" )[290,291] &&[292,294] ([297,298] name[298,303] ==/!=/===/!==[304,307] null[308,312] ||[313,315] name[316,321] ==/!=/===/!==[322,325] name[326,335] )[335,336] )[338,339] ;[339,340] }[341,342] var[343,346] name[347,353] =[354,355] [[356,357] null[357,361] ,[361,362] name[363,372] ,[372,373] num[374,375] ,[375,376] string[377,379|378,378]="" ,[379,380] {[381,382] }[382,383] ][383,384] ;[384,385] for[386,389] ([390,391] var[391,394] name[395,396] =[397,398] num[399,400] ;[400,401] name[402,403] </>/<=/>=[404,405] name[406,412] .[412,413] name[413,419] ;[419,420] name[421,422] ++/--[422,424] )[424,425] {[426,427] name[429,436] .[436,437] name[437,440] ([440,441] name[444,457] ([457,458] name[458,464] [[464,465] name[465,466] ][466,467] ,[467,468] name[469,470] )[470,471] ,[471,472] name[475,487] ([487,488] name[488,494] [[494,495] name[495,496] ][496,497] ,[497,498] name[499,500] %[501,502] num[503,504] )[504,505] ,[505,506] name[509,520] ([520,521] name[521,527] [[527,528] name[528,529] ][529,530] ,[530,531] name[532,538] [[538,539] name[539,545] .[545,546] name[546,552] +/-[553,554] num[555,556] +/-[557,558] name[559,560] ][560,561] )[561,562] )[564,565] ;[565,566] }[567,568] end=569
```

## parses: tree

```
Program[0,569] sourceType="module"
  body[0]: FunctionDeclaration[0,98]
    id: Identifier[9,22] name="missingAndSet"
    params[0]: Identifier[23,28] name="value"
    params[1]: Identifier[30,35] name="other"
    body: BlockStatement[37,98]
      body: ReturnStatement[40,96]
        argument: LogicalExpression[47,95] operator="&&"
          left: LogicalExpression[48,85] operator="||"
            left: BinaryExpression[48,62] operator="==="
              left: Identifier[48,53] name="value"
              right: Literal[58,62] raw="null"
            right: BinaryExpression[66,85] operator="==="
              left: Identifier[66,71] name="value"
              right: Identifier[76,85] name="undefined"
          right: Identifier[90,95] name="other"
  body[1]: FunctionDeclaration[99,193]
    id: Identifier[108,120] name="setOrPresent"
    params[0]: Identifier[121,126] name="value"
    params[1]: Identifier[128,133] name="other"
    body: BlockStatement[135,193]
      body: ReturnStatement[138,191]
        argument: LogicalExpression[145,190] operator="||"
          left: Identifier[145,150] name="other"
          right: LogicalExpression[155,189] operator="&&"
            left: BinaryExpression[155,169] operator="!=="
              left: Identifier[155,160] name="value"
              right: Literal[165,169] raw="null"
            right: BinaryExpression[173,189] operator="!=="
              left: Identifier[173,178] name="value"
              right: UnaryExpression[183,189] prefix operator="void"
                argument: Literal[188,189] value=0 raw="0"
  body[2]: FunctionDeclaration[194,342]
    id: Identifier[203,214] name="bothMissing"
    params[0]: Identifier[215,220] name="value"
    params[1]: Identifier[222,227] name="other"
    body: BlockStatement[229,342]
      body: ReturnStatement[232,340]
        argument: LogicalExpression[243,336] operator="&&"
          left: LogicalExpression[244,290] operator="||"
            left: BinaryExpression[244,258] operator="==="
              left: Identifier[244,249] name="value"
              right: Literal[254,258] raw="null"
            right: BinaryExpression[262,290] operator="==="
              left: UnaryExpression[262,274] prefix operator="typeof"
                argument: Identifier[269,274] name="value"
              right: Literal[279,290] value="undefined" raw="\"undefined\""
          right: LogicalExpression[298,335] operator="||"
            left: BinaryExpression[298,312] operator="==="
              left: Identifier[298,303] name="other"
              right: Literal[308,312] raw="null"
            right: BinaryExpression[316,335] operator="==="
              left: Identifier[316,321] name="other"
              right: Identifier[326,335] name="undefined"
  body[3]: VariableDeclaration[343,385] kind="var"
    declarations: VariableDeclarator[347,384]
      id: Identifier[347,353] name="inputs"
      init: ArrayExpression[356,384]
        elements[0]: Literal[357,361] raw="null"
        elements[1]: Identifier[363,372] name="undefined"
        elements[2]: Literal[374,375] value=0 raw="0"
        elements[3]: Literal[377,379] raw="\"\""
        elements[4]: ObjectExpression[381,383]
  body[4]: ForStatement[386,568]
    init: VariableDeclaration[391,400] kind="var"
      declarations: VariableDeclarator[395,400]
        id: Identifier[395,396] name="i"
        init: Literal[399,400] value=0 raw="0"
    test: BinaryExpression[402,419] operator="<"
      left: Identifier[402,403] name="i"
      right: MemberExpression[406,419]
        object: Identifier[406,412] name="inputs"
        property: Identifier[413,419] name="length"
    update: UpdateExpression[421,424] operator="++"
      argument: Identifier[421,422] name="i"
    body: BlockStatement[426,568]
      body: ExpressionStatement[429,566]
        expression: CallExpression[429,565]
          callee: MemberExpression[429,440]
            object: Identifier[429,436] name="console"
            property: Identifier[437,440] name="log"
          arguments[0]: CallExpression[444,471]
            callee: Identifier[444,457] name="missingAndSet"
            arguments[0]: MemberExpression[458,467] computed
              object: Identifier[458,464] name="inputs"
              property: Identifier[465,466] name="i"
            arguments[1]: Identifier[469,470] name="i"
          arguments[1]: CallExpression[475,505]
            callee: Identifier[475,487] name="setOrPresent"
            arguments[0]: MemberExpression[488,497] computed
              object: Identifier[488,494] name="inputs"
              property: Identifier[495,496] name="i"
            arguments[1]: BinaryExpression[499,504] operator="%"
              left: Identifier[499,500] name="i"
              right: Literal[503,504] value=2 raw="2"
          arguments[2]: CallExpression[509,562]
            callee: Identifier[509,520] name="bothMissing"
            arguments[0]: MemberExpression[521,530] computed
              object: Identifier[521,527] name="inputs"
              property: Identifier[528,529] name="i"
            arguments[1]: MemberExpression[532,561] computed
              object: Identifier[532,538] name="inputs"
              property: BinaryExpression[539,560] operator="-"
                left: BinaryExpression[539,556] operator="-"
                  left: MemberExpression[539,552]
                    object: Identifier[539,545] name="inputs"
                    property: Identifier[546,552] name="length"
                  right: Literal[555,556] value=1 raw="1"
                right: Identifier[559,560] name="i"
```

## prints {"mode":"minify"}: code

```
function missingAndSet(value,other){return(value===null||value===undefined)&&other}function setOrPresent(value,other){return other||value!==null&&value!==void 0}function bothMissing(value,other){return(value===null||typeof value==="undefined")&&(other===null||other===undefined)}var inputs=[null,undefined,0,"",{}];for(var i=0;i<inputs.length;i++){console.log(missingAndSet(inputs[i],i),setOrPresent(inputs[i],i%2),bothMissing(inputs[i],inputs[inputs.length-1-i]))}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function missingAndSet(value,other){return value==null&&other}function setOrPresent(value,other){return other||value!=null}function bothMissing(value,other){return value==null&&other==null}for(var inputs=[null,void 0,0,"",{}],i=0;i<inputs.length;i++)console.log(missingAndSet(inputs[i],i),setOrPresent(inputs[i],i%2),bothMissing(inputs[i],inputs[inputs.length-1-i]));
```
