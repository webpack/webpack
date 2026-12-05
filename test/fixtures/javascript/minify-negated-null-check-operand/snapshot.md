## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] ,[22,23] name[24,29] )[29,30] {[31,32] return[34,40] !/~[41,42] ([42,43] ([43,44] name[44,49] ==/!=/===/!==[50,53] null[54,58] ||[59,61] name[62,67] ==/!=/===/!==[68,71] void[72,76] num[77,78] )[78,79] &&[80,82] name[83,88] )[88,89] ;[89,90] }[91,92] function[93,101] name[102,109] ([109,110] name[110,115] ,[115,116] name[117,122] )[122,123] {[124,125] return[127,133] !/~[134,135] ([135,136] name[136,141] ||[142,144] ([145,146] name[146,151] ==/!=/===/!==[152,155] null[156,160] &&[161,163] name[164,169] ==/!=/===/!==[170,173] name[174,183] )[183,184] )[184,185] ;[185,186] }[187,188] var[189,192] name[193,199] =[200,201] [[202,203] null[203,207] ,[207,208] name[209,218] ,[218,219] num[220,221] ,[221,222] string[223,225|224,224]="" ,[225,226] {[227,228] }[228,229] ][229,230] ;[230,231] for[232,235] ([236,237] var[237,240] name[241,242] =[243,244] num[245,246] ;[246,247] name[248,249] </>/<=/>=[250,251] name[252,258] .[258,259] name[259,265] ;[265,266] name[267,268] ++/--[268,270] )[270,271] {[272,273] name[275,282] .[282,283] name[283,286] ([286,287] name[287,294] ([294,295] name[295,301] [[301,302] name[302,303] ][303,304] ,[304,305] name[306,307] %[308,309] num[310,311] )[311,312] ,[312,313] name[314,321] ([321,322] name[322,328] [[328,329] name[329,330] ][330,331] ,[331,332] name[333,334] %[335,336] num[337,338] )[338,339] )[339,340] ;[340,341] }[342,343] end=344
```

## parses: tree

```
Program[0,344] sourceType="module"
  body[0]: FunctionDeclaration[0,92]
    id: Identifier[9,16] name="missing"
    params[0]: Identifier[17,22] name="value"
    params[1]: Identifier[24,29] name="other"
    body: BlockStatement[31,92]
      body: ReturnStatement[34,90]
        argument: UnaryExpression[41,89] prefix operator="!"
          argument: LogicalExpression[43,88] operator="&&"
            left: LogicalExpression[44,78] operator="||"
              left: BinaryExpression[44,58] operator="==="
                left: Identifier[44,49] name="value"
                right: Literal[54,58] raw="null"
              right: BinaryExpression[62,78] operator="==="
                left: Identifier[62,67] name="value"
                right: UnaryExpression[72,78] prefix operator="void"
                  argument: Literal[77,78] value=0 raw="0"
            right: Identifier[83,88] name="other"
  body[1]: FunctionDeclaration[93,188]
    id: Identifier[102,109] name="present"
    params[0]: Identifier[110,115] name="value"
    params[1]: Identifier[117,122] name="other"
    body: BlockStatement[124,188]
      body: ReturnStatement[127,186]
        argument: UnaryExpression[134,185] prefix operator="!"
          argument: LogicalExpression[136,184] operator="||"
            left: Identifier[136,141] name="other"
            right: LogicalExpression[146,183] operator="&&"
              left: BinaryExpression[146,160] operator="!=="
                left: Identifier[146,151] name="value"
                right: Literal[156,160] raw="null"
              right: BinaryExpression[164,183] operator="!=="
                left: Identifier[164,169] name="value"
                right: Identifier[174,183] name="undefined"
  body[2]: VariableDeclaration[189,231] kind="var"
    declarations: VariableDeclarator[193,230]
      id: Identifier[193,199] name="inputs"
      init: ArrayExpression[202,230]
        elements[0]: Literal[203,207] raw="null"
        elements[1]: Identifier[209,218] name="undefined"
        elements[2]: Literal[220,221] value=0 raw="0"
        elements[3]: Literal[223,225] raw="\"\""
        elements[4]: ObjectExpression[227,229]
  body[3]: ForStatement[232,343]
    init: VariableDeclaration[237,246] kind="var"
      declarations: VariableDeclarator[241,246]
        id: Identifier[241,242] name="i"
        init: Literal[245,246] value=0 raw="0"
    test: BinaryExpression[248,265] operator="<"
      left: Identifier[248,249] name="i"
      right: MemberExpression[252,265]
        object: Identifier[252,258] name="inputs"
        property: Identifier[259,265] name="length"
    update: UpdateExpression[267,270] operator="++"
      argument: Identifier[267,268] name="i"
    body: BlockStatement[272,343]
      body: ExpressionStatement[275,341]
        expression: CallExpression[275,340]
          callee: MemberExpression[275,286]
            object: Identifier[275,282] name="console"
            property: Identifier[283,286] name="log"
          arguments[0]: CallExpression[287,312]
            callee: Identifier[287,294] name="missing"
            arguments[0]: MemberExpression[295,304] computed
              object: Identifier[295,301] name="inputs"
              property: Identifier[302,303] name="i"
            arguments[1]: BinaryExpression[306,311] operator="%"
              left: Identifier[306,307] name="i"
              right: Literal[310,311] value=2 raw="2"
          arguments[1]: CallExpression[314,339]
            callee: Identifier[314,321] name="present"
            arguments[0]: MemberExpression[322,331] computed
              object: Identifier[322,328] name="inputs"
              property: Identifier[329,330] name="i"
            arguments[1]: BinaryExpression[333,338] operator="%"
              left: Identifier[333,334] name="i"
              right: Literal[337,338] value=2 raw="2"
```

## prints {"mode":"minify"}: code

```
function missing(value,other){return!((value===null||value===void 0)&&other)}function present(value,other){return!(other||value!==null&&value!==undefined)}var inputs=[null,undefined,0,"",{}];for(var i=0;i<inputs.length;i++){console.log(missing(inputs[i],i%2),present(inputs[i],i%2))}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function missing(value,other){return value!=null||!other}function present(value,other){return!other&&value==null}for(var inputs=[null,void 0,0,"",{}],i=0;i<inputs.length;i++)console.log(missing(inputs[i],i%2),present(inputs[i],i%2));
```
