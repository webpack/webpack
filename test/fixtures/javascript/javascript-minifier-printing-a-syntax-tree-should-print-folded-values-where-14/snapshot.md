## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] ([17,18] string[18,24|19,23]="a b " +/-[25,26] string[27,32|28,31]="c d" )[32,33] .[33,34] name[34,39] ([39,40] string[40,43|41,42]=" " )[43,44] ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ExportNamedDeclaration[0,45]
    declaration: VariableDeclaration[7,45] kind="const"
      declarations: VariableDeclarator[13,44]
        id: Identifier[13,14] name="s"
        init: CallExpression[17,44]
          callee: MemberExpression[17,39]
            object: BinaryExpression[18,32] operator="+"
              left: Literal[18,24] value="a b " raw="\"a b \""
              right: Literal[27,32] value="c d" raw="\"c d\""
            property: Identifier[34,39] name="split"
          arguments: Literal[40,43] value=" " raw="\" \""
```

## prints {"mode":"beautify"}: code

```
export const s = ("a b " + "c d").split(" ");
```

## prints {"mode":"minify"}: code

```
export const s=("a b "+"c d").split(" ");
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export const s="a b c d".split(" ");
```
