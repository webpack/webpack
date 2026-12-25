## tokenizes: tokens

```
comment[0,76|2,76|0,2]// function[77,85] name[86,90] ([90,91] name[91,96] )[96,97] {[98,99] return[101,107] name[108,113] ;[113,114] }[115,116] try[117,120] {[121,122] ([124,125] function[125,133] *[133,134] ([135,136] )[136,137] {[138,139] }[139,140] )[140,141] ([141,142] name[142,146] ([146,147] num[147,148] )[148,149] .[149,150] name[150,154] ([154,155] )[155,156] )[156,157] ;[157,158] }[159,160] catch[161,166] ([167,168] name[168,173] )[173,174] {[175,176] name[178,181] ([181,182] name[182,187] .[187,188] name[188,192] )[192,193] ;[193,194] }[195,196] function[197,205] name[206,214] ([214,215] name[215,220] )[220,221] {[222,223] return[225,231] ([232,233] ([233,234] )[234,235] =>[236,238] ([239,240] string[240,246|241,245]="a\nb" )[246,247] )[247,248] ([248,249] )[249,250] .[250,251] name[251,257] ;[257,258] }[259,260] name[261,264] ([264,265] name[265,273] ([273,274] name[274,277] ([277,278] num[278,279] )[279,280] )[280,281] )[281,282] ;[282,283] end=284
```

## parses: tree

```
Program[0,284] sourceType="module"
  body[0]: FunctionDeclaration[77,116]
    id: Identifier[86,90] name="list"
    params: Identifier[91,96] name="value"
    body: BlockStatement[98,116]
      body: ReturnStatement[101,114]
        argument: Identifier[108,113] name="given"
  body[1]: TryStatement[117,196]
    block: BlockStatement[121,160]
      body: ExpressionStatement[124,158]
        expression: CallExpression[124,157]
          callee: FunctionExpression[125,140] generator
            body: BlockStatement[138,140]
          arguments: CallExpression[142,156]
            callee: MemberExpression[142,154]
              object: CallExpression[142,149]
                callee: Identifier[142,146] name="list"
                arguments: Literal[147,148] value=2 raw="2"
              property: Identifier[150,154] name="join"
    handler: CatchClause[161,196]
      param: Identifier[168,173] name="error"
      body: BlockStatement[175,196]
        body: ExpressionStatement[178,194]
          expression: CallExpression[178,193]
            callee: Identifier[178,181] name="say"
            arguments: MemberExpression[182,192]
              object: Identifier[182,187] name="error"
              property: Identifier[188,192] name="name"
  body[2]: FunctionDeclaration[197,260]
    id: Identifier[206,214] name="measures"
    params: Identifier[215,220] name="value"
    body: BlockStatement[222,260]
      body: ReturnStatement[225,258]
        argument: MemberExpression[232,257]
          object: CallExpression[232,250]
            callee: ArrowFunctionExpression[233,247] expression
              body: Literal[240,246] value="a\nb" raw="\"a\\nb\""
          property: Identifier[251,257] name="length"
  body[3]: ExpressionStatement[261,283]
    expression: CallExpression[261,282]
      callee: Identifier[261,264] name="say"
      arguments: CallExpression[265,281]
        callee: Identifier[265,273] name="measures"
        arguments: CallExpression[274,280]
          callee: Identifier[274,277] name="say"
          arguments: Literal[278,279] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function list(value) {
  return given;
}
try {
  (function* () {})(list(2).join());
} catch (error) {
  say(error.name);
}
function measures(value) {
  return (() => "a\nb")().length;
}
say(measures(say(1)));
```

## prints {"mode":"minify"}: code

```
function list(value){return given}try{(function*(){})(list(2).join())}catch(error){say(error.name)}function measures(value){return(()=>"a\nb")().length}say(measures(say(1)));
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":true,"passes":3,"pure_getters":true,"unsafe_arrows":true,"unsafe_methods":true},"ecma":2020,"mangle":{"toplevel":true},"toplevel":true}: code

```
try{given.join()}catch(n){say(n.name)}say((say(1),3));
```

## prints {"mode":"copy"}: code

```
// A call that gives a list or a text joins as that, once nothing else runs.
function list(value) {
	return given;
}
try {
	(function* () {})(list(2).join());
} catch (error) {
	say(error.name);
}
function measures(value) {
	return (() => ("a\nb"))().length;
}
say(measures(say(1)));

```
