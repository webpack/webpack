## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] ([6,7] )[7,8] =>[8,10] string[10,13|11,12]="k" ,[13,14] name[14,15] =[15,16] ([16,17] )[17,18] =>[18,20] string[20,31|21,30]="prototype" ;[31,32] try[32,35] {[35,36] ([36,37] class[37,42] {[42,43] [[43,44] name[44,45] ([45,46] )[46,47] ][47,48] ([48,49] )[49,50] {[50,51] }[51,52] name[52,58] [[58,59] string[59,70|60,69]="prototype" ][70,71] ([71,72] )[72,73] {[73,74] }[74,75] }[75,76] )[76,77] }[77,78] catch[78,83] ([83,84] name[84,85] )[85,86] {[86,87] name[87,94] .[94,95] name[95,98] ([98,99] name[99,100] .[100,101] name[101,105] )[105,106] }[106,107] try[107,110] {[110,111] ([111,112] class[112,117] {[117,118] [[118,119] name[119,120] ([120,121] )[121,122] ][122,123] ;[123,124] name[124,130] [[130,131] string[131,142|132,141]="prototype" ][142,143] =[143,144] num[144,145] }[145,146] )[146,147] }[147,148] catch[148,153] ([153,154] name[154,155] )[155,156] {[156,157] name[157,164] .[164,165] name[165,168] ([168,169] name[169,170] .[170,171] name[171,175] )[175,176] }[176,177] try[177,180] {[180,181] ([181,182] class[182,187] {[187,188] [[188,189] name[189,190] ([190,191] )[191,192] ][192,193] ;[193,194] name[194,200] [[200,201] name[201,202] ([202,203] )[203,204] ][204,205] =[205,206] num[206,207] }[207,208] )[208,209] }[209,210] catch[210,215] ([215,216] name[216,217] )[217,218] {[218,219] name[219,226] .[226,227] name[227,230] ([230,231] name[231,232] .[232,233] name[233,237] )[237,238] }[238,239] end=239
```

## parses: tree

```
Program[0,239] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="var"
    declarations[0]: VariableDeclarator[4,13]
      id: Identifier[4,5] name="a"
      init: ArrowFunctionExpression[6,13] expression
        body: Literal[10,13] value="k" raw="\"k\""
    declarations[1]: VariableDeclarator[14,31]
      id: Identifier[14,15] name="k"
      init: ArrowFunctionExpression[16,31] expression
        body: Literal[20,31] value="prototype" raw="\"prototype\""
  body[1]: TryStatement[32,107]
    block: BlockStatement[35,78]
      body: ExpressionStatement[36,77]
        expression: ClassExpression[37,76]
          body: ClassBody[42,76]
            body[0]: MethodDefinition[43,52] computed kind="method"
              key: CallExpression[44,47]
                callee: Identifier[44,45] name="a"
              value: FunctionExpression[48,52]
                body: BlockStatement[50,52]
            body[1]: MethodDefinition[52,75] computed static kind="method"
              key: Literal[59,70] value="prototype" raw="\"prototype\""
              value: FunctionExpression[71,75]
                body: BlockStatement[73,75]
    handler: CatchClause[78,107]
      param: Identifier[84,85] name="e"
      body: BlockStatement[86,107]
        body: ExpressionStatement[87,106]
          expression: CallExpression[87,106]
            callee: MemberExpression[87,98]
              object: Identifier[87,94] name="console"
              property: Identifier[95,98] name="log"
            arguments: MemberExpression[99,105]
              object: Identifier[99,100] name="e"
              property: Identifier[101,105] name="name"
  body[2]: TryStatement[107,177]
    block: BlockStatement[110,148]
      body: ExpressionStatement[111,147]
        expression: ClassExpression[112,146]
          body: ClassBody[117,146]
            body[0]: PropertyDefinition[118,124] computed
              key: CallExpression[119,122]
                callee: Identifier[119,120] name="a"
            body[1]: PropertyDefinition[124,145] computed static
              key: Literal[131,142] value="prototype" raw="\"prototype\""
              value: Literal[144,145] value=1 raw="1"
    handler: CatchClause[148,177]
      param: Identifier[154,155] name="e"
      body: BlockStatement[156,177]
        body: ExpressionStatement[157,176]
          expression: CallExpression[157,176]
            callee: MemberExpression[157,168]
              object: Identifier[157,164] name="console"
              property: Identifier[165,168] name="log"
            arguments: MemberExpression[169,175]
              object: Identifier[169,170] name="e"
              property: Identifier[171,175] name="name"
  body[3]: TryStatement[177,239]
    block: BlockStatement[180,210]
      body: ExpressionStatement[181,209]
        expression: ClassExpression[182,208]
          body: ClassBody[187,208]
            body[0]: PropertyDefinition[188,194] computed
              key: CallExpression[189,192]
                callee: Identifier[189,190] name="a"
            body[1]: PropertyDefinition[194,207] computed static
              key: CallExpression[201,204]
                callee: Identifier[201,202] name="k"
              value: Literal[206,207] value=1 raw="1"
    handler: CatchClause[210,239]
      param: Identifier[216,217] name="e"
      body: BlockStatement[218,239]
        body: ExpressionStatement[219,238]
          expression: CallExpression[219,238]
            callee: MemberExpression[219,230]
              object: Identifier[219,226] name="console"
              property: Identifier[227,230] name="log"
            arguments: MemberExpression[231,237]
              object: Identifier[231,232] name="e"
              property: Identifier[233,237] name="name"
```

## prints {"mode":"beautify"}: code

```
var a = () => "k", k = () => "prototype";
try {
  (
    class {
      [a()]() {}
      static ["prototype"]() {}
    }
  );
} catch (e) {
  console.log(e.name);
}
try {
  (
    class {
      [a()];
      static ["prototype"]=1;
    }
  );
} catch (e) {
  console.log(e.name);
}
try {
  (
    class {
      [a()];
      static [k()]=1;
    }
  );
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
var a=()=>"k",k=()=>"prototype";try{(class{[a()](){}static["prototype"](){}})}catch(e){console.log(e.name)}try{(class{[a()];static["prototype"]=1})}catch(e){console.log(e.name)}try{(class{[a()];static[k()]=1})}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
var a=()=>"k",k=()=>"prototype";try{(class{[a()](){}static["prototype"](){}})}catch(e){console.log(e.name)}try{(class{[a()];static["prototype"]=1})}catch(e){console.log(e.name)}try{(class{[a()];static[k()]=1})}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
var a=()=>"k",k=()=>"prototype";try{(class{[a()](){}static["prototype"](){}})}catch(e){console.log(e.name)}try{(class{[a()];static["prototype"]=1})}catch(e){console.log(e.name)}try{(class{[a()];static[k()]=1})}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
var a=()=>"k",k=()=>"prototype";try{(class{[a()](){}static["prototype"](){}})}catch(e){console.log(e.name)}try{(class{[a()];static["prototype"]=1})}catch(e){console.log(e.name)}try{(class{[a()];static[k()]=1})}catch(e){console.log(e.name)}
```
