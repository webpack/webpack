## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] [[11,12] {[12,13] name[14,15] :[15,16] [[17,18] name[18,19] =[20,21] name[22,23] ][23,24] =[25,26] name[27,28] }[29,30] ][30,31] =[32,33] name[34,35] )[35,36] {[37,38] return[39,45] name[46,47] ;[47,48] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    params: AssignmentPattern[11,35]
      left: ArrayPattern[11,31]
        elements: ObjectPattern[12,30]
          properties: Property[14,28] kind="init"
            key: Identifier[14,15] name="a"
            value: AssignmentPattern[17,28]
              left: ArrayPattern[17,24]
                elements: AssignmentPattern[18,23]
                  left: Identifier[18,19] name="b"
                  right: Identifier[22,23] name="c"
              right: Identifier[27,28] name="d"
      right: Identifier[34,35] name="e"
    body: BlockStatement[37,50]
      body: ReturnStatement[39,48]
        argument: Identifier[46,47] name="b"
```

## prints {"mode":"beautify"}: code

```
function f([{ a: [b = c] = d }] = e) {
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f([{a:[b=c]=d}]=e){return b}
```

## prints {"mode":"copy"}: code

```
function f([{ a: [b = c] = d }] = e) { return b; }
```
