## tokenizes: tokens

```
try[0,3] {[3,4] name[4,12] `[12,13] template[13,13] `[13,14] }[14,15] catch[15,20] ([20,21] name[21,22] )[22,23] {[23,24] name[24,31] .[31,32] name[32,35] ([35,36] name[36,37] .[37,38] name[38,42] )[42,43] }[43,44] try[44,47] {[47,48] class[48,53] name[54,55] extends[56,63] name[64,72] {[72,73] }[73,74] }[74,75] catch[75,80] ([80,81] name[81,82] )[82,83] {[83,84] name[84,91] .[91,92] name[92,95] ([95,96] name[96,97] .[97,98] name[98,102] )[102,103] }[103,104] try[104,107] {[107,108] ([108,109] class[109,114] extends[115,122] name[123,129] .[129,130] name[130,147] {[147,148] }[148,149] )[149,150] }[150,151] catch[151,156] ([156,157] name[157,158] )[158,159] {[159,160] name[160,167] .[167,168] name[168,171] ([171,172] name[172,173] .[173,174] name[174,178] )[178,179] }[179,180] end=180
```

## parses: tree

```
Program[0,180] sourceType="module"
  body[0]: TryStatement[0,44]
    block: BlockStatement[3,15]
      body: ExpressionStatement[4,14]
        expression: TaggedTemplateExpression[4,14]
          tag: Identifier[4,12] name="Infinity"
          quasi: TemplateLiteral[12,14]
            quasis: TemplateElement[13,13] value={"raw":"","cooked":""} tail
    handler: CatchClause[15,44]
      param: Identifier[21,22] name="e"
      body: BlockStatement[23,44]
        body: ExpressionStatement[24,43]
          expression: CallExpression[24,43]
            callee: MemberExpression[24,35]
              object: Identifier[24,31] name="console"
              property: Identifier[32,35] name="log"
            arguments: MemberExpression[36,42]
              object: Identifier[36,37] name="e"
              property: Identifier[38,42] name="name"
  body[1]: TryStatement[44,104]
    block: BlockStatement[47,75]
      body: ClassDeclaration[48,74]
        id: Identifier[54,55] name="A"
        superClass: Identifier[64,72] name="Infinity"
        body: ClassBody[72,74]
    handler: CatchClause[75,104]
      param: Identifier[81,82] name="e"
      body: BlockStatement[83,104]
        body: ExpressionStatement[84,103]
          expression: CallExpression[84,103]
            callee: MemberExpression[84,95]
              object: Identifier[84,91] name="console"
              property: Identifier[92,95] name="log"
            arguments: MemberExpression[96,102]
              object: Identifier[96,97] name="e"
              property: Identifier[98,102] name="name"
  body[2]: TryStatement[104,180]
    block: BlockStatement[107,151]
      body: ExpressionStatement[108,150]
        expression: ClassExpression[109,149]
          superClass: MemberExpression[123,147]
            object: Identifier[123,129] name="Number"
            property: Identifier[130,147] name="POSITIVE_INFINITY"
          body: ClassBody[147,149]
    handler: CatchClause[151,180]
      param: Identifier[157,158] name="e"
      body: BlockStatement[159,180]
        body: ExpressionStatement[160,179]
          expression: CallExpression[160,179]
            callee: MemberExpression[160,171]
              object: Identifier[160,167] name="console"
              property: Identifier[168,171] name="log"
            arguments: MemberExpression[172,178]
              object: Identifier[172,173] name="e"
              property: Identifier[174,178] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  Infinity``;
} catch (e) {
  console.log(e.name);
}
try {
  class A extends Infinity {}
} catch (e) {
  console.log(e.name);
}
try {
  (class extends Number.POSITIVE_INFINITY {});
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
try{Infinity``}catch(e){console.log(e.name)}try{class A extends Infinity{}}catch(e){console.log(e.name)}try{(class extends Number.POSITIVE_INFINITY{})}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":true}: code

```
try{(1/0)``}catch(e){console.log(e.name)}try{class e extends Infinity{}}catch(e){console.log(e.name)}try{(class extends(1/0){})}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
try{Infinity``}catch(e){console.log(e.name)}try{class A extends Infinity{}}catch(e){console.log(e.name)}try{(class extends Number.POSITIVE_INFINITY{})}catch(e){console.log(e.name)}
```
