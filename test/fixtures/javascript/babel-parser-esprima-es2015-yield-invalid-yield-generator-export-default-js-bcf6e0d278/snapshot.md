## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] *[24,25] name[25,30] ([30,31] )[31,32] {[33,34] }[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExportDefaultDeclaration[0,35]
    declaration: FunctionDeclaration[15,35] generator
      id: Identifier[25,30] name="yield"
      body: BlockStatement[33,35]
```

## parses: errors

```
warning[25,30]:unexpected-reserved-word warning[25,30]:strict-eval-arguments-binding
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:25)
```
