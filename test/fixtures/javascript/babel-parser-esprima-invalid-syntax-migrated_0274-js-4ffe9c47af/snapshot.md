## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,20] ([20,21] )[21,22] {[22,23] }[23,24] string[25,38|26,37]="constructor" ([38,39] )[39,40] {[40,41] }[41,42] }[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ClassDeclaration[0,43]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,43]
      body[0]: MethodDefinition[9,24] kind="constructor"
        key: Identifier[9,20] name="constructor"
        value: FunctionExpression[20,24]
          body: BlockStatement[22,24]
      body[1]: MethodDefinition[25,42] kind="constructor"
        key: Literal[25,38] value="constructor" raw="\"constructor\""
        value: FunctionExpression[38,42]
          body: BlockStatement[40,42]
```

## parses: errors

```
warning[25,38]:duplicate-constructor
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Duplicate constructor in the same class (1:25)
```
