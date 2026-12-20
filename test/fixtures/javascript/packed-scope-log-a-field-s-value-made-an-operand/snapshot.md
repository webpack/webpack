## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] {[15,16] name[18,24] name[25,26] =[27,28] name[29,30] ?[31,32] num[33,34] :[35,36] ([37,38] )[38,39] =>[40,42] {[43,44] }[44,45] ;[45,46] }[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ExportNamedDeclaration[0,48]
    declaration: ClassDeclaration[7,48]
      id: Identifier[13,14] name="A"
      body: ClassBody[15,48]
        body: PropertyDefinition[18,46] static
          key: Identifier[25,26] name="v"
          value: ConditionalExpression[29,45]
            test: Identifier[29,30] name="c"
            consequent: Literal[33,34] value=1 raw="1"
            alternate: ArrowFunctionExpression[37,45]
              body: BlockStatement[43,45]
```

## prints {"mode":"beautify"}: code

```
export class A {
  static v=c ? 1 : () => {};
}
```

## prints {"mode":"minify"}: code

```
export class A{static v=c?1:()=>{}}
```

## prints {"mode":"copy"}: code

```
export class A {
	static v = c ? 1 : () => {};
}

```
