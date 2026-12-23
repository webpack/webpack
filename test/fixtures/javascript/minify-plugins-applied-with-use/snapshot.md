## tokenizes: tokens

```
export[0,6] function[7,15] name[16,19] ([19,20] name[20,25] ,[25,26] name[27,33] )[33,34] {[35,36] const[38,43] name[44,49] =[50,51] name[52,57] +/-[58,59] name[60,66] ;[66,67] return[69,75] name[76,81] ;[81,82] }[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body: ExportNamedDeclaration[0,84]
    declaration: FunctionDeclaration[7,84]
      id: Identifier[16,19] name="sum"
      params[0]: Identifier[20,25] name="first"
      params[1]: Identifier[27,33] name="second"
      body: BlockStatement[35,84]
        body[0]: VariableDeclaration[38,67] kind="const"
          declarations: VariableDeclarator[44,66]
            id: Identifier[44,49] name="total"
            init: BinaryExpression[52,66] operator="+"
              left: Identifier[52,57] name="first"
              right: Identifier[60,66] name="second"
        body[1]: ReturnStatement[69,82]
          argument: Identifier[76,81] name="total"
```

## prints {"mode":"beautify"}: code

```
export function sum(first, second) {
  const total = first + second;
  return total;
}
```

## prints {"mode":"minify"}: code

```
export function sum(first,second){const total=first+second;return total}
```

## prints {"mode":"copy"}: code

```
export function sum(first, second) {
	const total = first + second;
	return total;
}

```
