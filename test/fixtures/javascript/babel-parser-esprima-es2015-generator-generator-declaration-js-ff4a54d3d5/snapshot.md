## tokenizes: tokens

```
function[0,8] *[9,10] name[10,13] ([13,14] )[14,15] {[16,17] }[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: FunctionDeclaration[0,18] generator
    id: Identifier[10,13] name="foo"
    body: BlockStatement[16,18]
```

## prints {"mode":"beautify"}: code

```
function* foo() {}
```

## prints {"mode":"minify"}: code

```
function*foo(){}
```

## prints {"mode":"copy"}: code

```
function *foo() {}

```
