## tokenizes: tokens

```
try[0,3] {[3,4] ([4,5] num[5,9] )[9,10] .[10,11] name[11,18] ([18,19] +/-[19,20] num[20,23] )[23,24] ;[24,25] name[25,32] .[32,33] name[33,36] ([36,37] string[37,53|38,52]="not-classified" )[53,54] }[54,55] catch[55,60] ([60,61] name[61,62] )[62,63] {[63,64] name[64,71] .[71,72] name[72,75] ([75,76] name[76,77] .[77,78] name[78,82] )[82,83] }[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body: TryStatement[0,84]
    block: BlockStatement[3,55]
      body[0]: ExpressionStatement[4,25]
        expression: CallExpression[4,24]
          callee: MemberExpression[4,18]
            object: Literal[5,9] value=1.23 raw="1.23"
            property: Identifier[11,18] name="toFixed"
          arguments: UnaryExpression[19,23] prefix operator="-"
            argument: Literal[20,23] value=1.5 raw="1.5"
      body[1]: ExpressionStatement[25,54]
        expression: CallExpression[25,54]
          callee: MemberExpression[25,36]
            object: Identifier[25,32] name="console"
            property: Identifier[33,36] name="log"
          arguments: Literal[37,53] value="not-classified" raw="\"not-classified\""
    handler: CatchClause[55,84]
      param: Identifier[61,62] name="e"
      body: BlockStatement[63,84]
        body: ExpressionStatement[64,83]
          expression: CallExpression[64,83]
            callee: MemberExpression[64,75]
              object: Identifier[64,71] name="console"
              property: Identifier[72,75] name="log"
            arguments: MemberExpression[76,82]
              object: Identifier[76,77] name="e"
              property: Identifier[78,82] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  1.23.toFixed(-1.5);
  console.log("not-classified");
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
try{1.23.toFixed(-1.5);console.log("not-classified")}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"ecma":2020}: code

```
try{1.23.toFixed(-1.5),console.log(`not-classified`)}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
try{(1.23).toFixed(-1.5);console.log("not-classified")}catch(e){console.log(e.name)}

```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
try{1.23.toFixed(-1.5),console.log("not-classified")}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":false},"mangle":true,"module":false,"sourceType":"script"}: code

```
try{1.23.toFixed(-1.5),console.log("not-classified")}catch(o){console.log(o.name)}
```
