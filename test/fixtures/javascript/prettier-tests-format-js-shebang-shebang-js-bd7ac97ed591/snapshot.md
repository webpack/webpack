## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! function[20,28] name[29,30] ([30,31] )[31,32] {[33,34] }[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[20,35]
    id: Identifier[29,30] name="a"
    body: BlockStatement[33,35]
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
