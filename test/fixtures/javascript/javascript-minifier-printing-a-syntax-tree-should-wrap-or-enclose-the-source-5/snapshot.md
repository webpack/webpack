## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! name[21,24] ([24,25] )[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[21,27]
    expression: CallExpression[21,26]
      callee: Identifier[21,24] name="foo"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
foo();
```

## prints {"mode":"minify","compress":false,"mangle":false,"enclose":true}: code

```
(function(){foo()})();
```

## prints {"mode":"copy"}: code

```
"#!/usr/bin/env node\r\nfoo();"
```
