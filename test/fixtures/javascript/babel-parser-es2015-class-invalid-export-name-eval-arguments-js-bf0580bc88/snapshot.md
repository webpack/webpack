## tokenizes: tokens

```
export[0,6] class[7,12] name[13,22] {[23,24] }[24,25] export[26,32] default[33,40] class[41,46] name[47,51] {[52,53] }[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: ExportNamedDeclaration[0,25]
    declaration: ClassDeclaration[7,25]
      id: Identifier[13,22] name="arguments"
      body: ClassBody[23,25]
  body[1]: ExportDefaultDeclaration[26,54]
    declaration: ClassDeclaration[41,54]
      id: Identifier[47,51] name="eval"
      body: ClassBody[52,54]
```

## parses: errors

```
warning[13,22]:strict-eval-arguments-binding warning[47,51]:strict-eval-arguments-binding
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (1:13)
```
