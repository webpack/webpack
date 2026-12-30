## blanks: code

```
try {
	risky();
} catch (error         ) {
	console.log(error);
}
try {} catch ({ message }     ) {}

```

## tokenizes: tokens

```
try[0,3] {[4,5] name[7,12] ([12,13] )[13,14] ;[14,15] }[16,17] catch[18,23] ([24,25] name[25,30] )[39,40] {[41,42] name[44,51] .[51,52] name[52,55] ([55,56] name[56,61] )[61,62] ;[62,63] }[64,65] try[66,69] {[70,71] }[71,72] catch[73,78] ([79,80] {[80,81] name[82,89] }[90,91] )[96,97] {[98,99] }[99,100] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body[0]: TryStatement[0,65]
    block: BlockStatement[4,17]
      body: ExpressionStatement[7,15]
        expression: CallExpression[7,14]
          callee: Identifier[7,12] name="risky"
    handler: CatchClause[18,65]
      param: Identifier[25,30] name="error"
      body: BlockStatement[41,65]
        body: ExpressionStatement[44,63]
          expression: CallExpression[44,62]
            callee: MemberExpression[44,55]
              object: Identifier[44,51] name="console"
              property: Identifier[52,55] name="log"
            arguments: Identifier[56,61] name="error"
  body[1]: TryStatement[66,100]
    block: BlockStatement[70,72]
    handler: CatchClause[73,100]
      param: ObjectPattern[80,91]
        properties: Property[82,89] shorthand kind="init"
          key: Identifier[82,89] name="message"
          value: Identifier[82,89] name="message"
      body: BlockStatement[98,100]
```

## prints {"mode":"beautify"}: code

```
try {
  risky();
} catch (error) {
  console.log(error);
}
try {} catch ({ message }) {}
```

## prints {"mode":"minify"}: code

```
try{risky()}catch(error){console.log(error)}try{}catch({message}){}
```

## prints {"mode":"copy"}: code

```
try {
	risky();
} catch (error         ) {
	console.log(error);
}
try {} catch ({ message }     ) {}

```

## writes TypeScript's nodes: tree

```
Program[0,101] sourceType="module"
  body[0]: TryStatement[0,65]
    block: BlockStatement[4,17]
      body: ExpressionStatement[7,15]
        expression: CallExpression[7,14]
          callee: Identifier[7,12] name="risky"
    handler: CatchClause[18,65]
      param: Identifier[25,39] name="error"
        typeAnnotation: TSTypeAnnotation[30,39]
          typeAnnotation: TSUnknownKeyword[32,39]
      body: BlockStatement[41,65]
        body: ExpressionStatement[44,63]
          expression: CallExpression[44,62]
            callee: MemberExpression[44,55]
              object: Identifier[44,51] name="console"
              property: Identifier[52,55] name="log"
            arguments: Identifier[56,61] name="error"
  body[1]: TryStatement[66,100]
    block: BlockStatement[70,72]
    handler: CatchClause[73,100]
      param: ObjectPattern[80,96]
        properties: Property[82,89] shorthand kind="init"
          key: Identifier[82,89] name="message"
          value: Identifier[82,89] name="message"
        typeAnnotation: TSTypeAnnotation[91,96]
          typeAnnotation: TSAnyKeyword[93,96]
      body: BlockStatement[98,100]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
try {
  risky();
} catch (error: unknown) {
  console.log(error);
}
try {} catch ({ message }: any) {}
```

## prints {"typescript":true,"mode":"minify"}: code

```
try{risky()}catch(error:unknown){console.log(error)}try{}catch({message}:any){}
```
