## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" ;[14,15] name[18,19] ([19,20] name[20,21] )[21,22] {[23,24] return[29,35] privateId[36,38|37,38]="x" in[39,46]="in" error[39,46]:invalid-escaped-reserved-word end=39
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ClassDeclaration[0,55]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,55]
      body[0]: PropertyDefinition[12,15]
        key: PrivateIdentifier[12,14] name="x"
      body[1]: MethodDefinition[18,53] kind="method"
        key: Identifier[18,19] name="m"
        value: FunctionExpression[19,53]
          params: Identifier[20,21] name="o"
          body: BlockStatement[23,53]
            body: ReturnStatement[29,49]
              argument: BinaryExpression[36,48] operator="in"
                left: PrivateIdentifier[36,38] name="x"
                right: Identifier[47,48] name="o"
```

## parses: errors

```
warning[39,46]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword in (4:14)
```
