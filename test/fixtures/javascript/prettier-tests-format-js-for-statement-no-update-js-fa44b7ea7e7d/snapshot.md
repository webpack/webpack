## tokenizes: tokens

```
for[0,3] ([4,5] name[6,9] name[10,11] =[12,13] num[14,15] ,[15,16] name[17,18] =[19,20] num[21,22] ,[22,23] name[24,27] =[28,29] name[30,40] .[40,41] name[41,47] ,[47,48] name[49,53] =[54,55] name[56,66] .[66,67] name[67,73] ;[73,74] name[74,75] </>/<=/>=[76,77] name[78,81] ;[81,82] )[82,83] {[84,85] }[85,86] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body: ForStatement[0,86]
    init: VariableDeclaration[6,73] kind="let"
      declarations[0]: VariableDeclarator[10,15]
        id: Identifier[10,11] name="i"
        init: Literal[14,15] value=0 raw="0"
      declarations[1]: VariableDeclarator[17,22]
        id: Identifier[17,18] name="j"
        init: Literal[21,22] value=0 raw="0"
      declarations[2]: VariableDeclarator[24,47]
        id: Identifier[24,27] name="len"
        init: MemberExpression[30,47]
          object: Identifier[30,40] name="allMatches"
          property: Identifier[41,47] name="length"
      declarations[3]: VariableDeclarator[49,73]
        id: Identifier[49,53] name="lenJ"
        init: MemberExpression[56,73]
          object: Identifier[56,66] name="selections"
          property: Identifier[67,73] name="length"
    test: BinaryExpression[74,81] operator="<"
      left: Identifier[74,75] name="i"
      right: Identifier[78,81] name="len"
    body: BlockStatement[84,86]
```

## prints {"mode":"beautify"}: code

```
for (
  let i = 0, j = 0, len = allMatches.length, lenJ = selections.length; i < len;
) {}
```

## prints {"mode":"minify"}: code

```
for(let i=0,j=0,len=allMatches.length,lenJ=selections.length;i<len;){}
```

## prints {"mode":"copy"}: code

```
for ( let i = 0, j = 0, len = allMatches.length, lenJ = selections.length;i < len;) {}

```
