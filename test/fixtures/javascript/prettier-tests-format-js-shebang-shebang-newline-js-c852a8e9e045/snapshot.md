## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! function[21,29] name[30,31] ([31,32] )[32,33] {[34,35] }[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[21,36]
    id: Identifier[30,31] name="a"
    body: BlockStatement[34,36]
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
function a() {}
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node
function a(){}
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env node

function a() {}

```
