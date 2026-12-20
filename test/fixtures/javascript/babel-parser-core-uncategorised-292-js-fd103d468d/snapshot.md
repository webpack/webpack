## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] ...[15,18] name[18,22] )[22,23] {[24,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: FunctionDeclaration[0,27]
    id: Identifier[9,14] name="hello"
    params: RestElement[15,22]
      argument: Identifier[18,22] name="rest"
    body: BlockStatement[24,27]
```

## prints {"mode":"beautify"}: code

```
function hello(...rest) {}
```

## prints {"mode":"minify"}: code

```
function hello(...rest){}
```

## prints {"mode":"copy"}: code

```
function hello(...rest) { }
```
