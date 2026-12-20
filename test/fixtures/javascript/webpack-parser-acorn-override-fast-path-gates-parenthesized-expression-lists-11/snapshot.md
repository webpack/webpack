## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] return[16,22] ([23,24] name[24,29] ([30,31] name[31,36] )[36,37] )[37,38] ;[38,39] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41] generator
    id: Identifier[10,11] name="f"
    body: BlockStatement[14,41]
      body: ReturnStatement[16,39]
        argument: YieldExpression[24,37]
          argument: Identifier[31,36] name="value"
```

## prints {"mode":"beautify"}: code

```
function* f() {
  return yield value;
}
```

## prints {"mode":"minify"}: code

```
function*f(){return yield value}
```

## prints {"mode":"copy"}: code

```
function* f() { return (yield (value)); }
```
