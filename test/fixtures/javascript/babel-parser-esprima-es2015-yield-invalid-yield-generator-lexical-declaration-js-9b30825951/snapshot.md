## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] name[16,19] name[20,25] ;[25,26] }[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,28] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,28]
      body: VariableDeclaration[16,26] kind="let"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,25] name="yield"
```

## parses: errors

```
warning[20,25]:yield-binding-identifier warning[20,25]:unexpected-reserved-word warning[20,25]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'yield' as identifier inside a generator (1:20)
```
