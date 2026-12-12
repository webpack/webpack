## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] {[15,16] name[19,31] ([31,32] )[32,33] {[34,35] return[40,46] num[47,48] ;[48,49] }[52,53] name[57,70] ([70,71] )[71,72] {[72,73] return[78,84] num[85,86] ;[90,91] }[94,95] }[96,97] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body: ExportNamedDeclaration[0,97]
    declaration: ClassDeclaration[7,97]
      id: Identifier[13,14] name="F"
      body: ClassBody[15,97]
        body[0]: MethodDefinition[19,53] kind="method"
          key: Identifier[19,31] name="reformatThis"
          value: FunctionExpression[31,53]
            body: BlockStatement[34,53]
              body: ReturnStatement[40,49]
                argument: Literal[47,48] value=1 raw="1"
        body[1]: MethodDefinition[57,95] kind="method"
          key: Identifier[57,70] name="dontTouchThis"
          value: FunctionExpression[70,95]
            body: BlockStatement[72,95]
              body: ReturnStatement[78,91]
                argument: Literal[85,86] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
export class F {
  reformatThis() {
    return 1;
  }
  dontTouchThis() {
    return 2;
  }
}
```

## prints {"mode":"minify"}: code

```
export class F{reformatThis(){return 1}dontTouchThis(){return 2}}
```

## prints {"mode":"copy"}: code

```
export class F {
  reformatThis() {
    return 1;
  }

  dontTouchThis(){
    return 2    ;
  }
}

```
