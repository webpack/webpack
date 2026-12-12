## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] class[16,21] {[22,23] }[23,24] [[24,25] num[25,26] ][26,27] =[28,29] num[30,31] )[31,32] ;[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExportDefaultDeclaration[0,33]
    declaration: AssignmentExpression[16,31] operator="="
      left: MemberExpression[16,27] computed
        object: ClassExpression[16,24]
          body: ClassBody[22,24]
        property: Literal[25,26] value=1 raw="1"
      right: Literal[30,31] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export default (class {})[1] = 1;
```

## prints {"mode":"minify"}: code

```
export default(class{})[1]=1;
```

## prints {"mode":"copy"}: code

```
export default (class {}[1] = 1);

```
