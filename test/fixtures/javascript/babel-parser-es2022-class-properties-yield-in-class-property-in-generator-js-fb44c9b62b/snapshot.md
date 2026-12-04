## tokenizes: tokens

```
function[0,8] *[8,9] name[10,13] ([13,14] )[14,15] {[16,17] class[20,25] name[26,27] {[28,29] comment[34,74|36,74|34,36]// name[79,80] =[81,82] name[83,88] +/-[89,90] num[91,93] ;[93,94] }[97,98] }[99,100] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body: FunctionDeclaration[0,100] generator
    id: Identifier[10,13] name="foo"
    body: BlockStatement[16,100]
      body: ClassDeclaration[20,98]
        id: Identifier[26,27] name="C"
        body: ClassBody[28,98]
          body: PropertyDefinition[79,94]
            key: Identifier[79,80] name="p"
            value: BinaryExpression[83,93] operator="+"
              left: Identifier[83,88] name="yield"
              right: Literal[91,93] value=42 raw="42"
```

## parses: errors

```
warning[83,88]:unexpected-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (4:8)
```
