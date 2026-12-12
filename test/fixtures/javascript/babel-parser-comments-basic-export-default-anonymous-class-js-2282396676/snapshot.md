## tokenizes: tokens

```
comment[0,35|2,33|0,2]/* export[36,42] default[43,50] class[51,56] {[57,58] comment[63,98|65,96|63,65]/* name[103,110] ([110,111] )[111,112] {[112,113] }[118,119] }[120,121] end=122
```

## parses: tree

```
Program[0,122] sourceType="module"
  body: ExportDefaultDeclaration[36,121]
    declaration: ClassDeclaration[51,121]
      body: ClassBody[57,121]
        body: MethodDefinition[103,119] kind="method"
          key: Identifier[103,110] name="method1"
          value: FunctionExpression[110,119]
            body: BlockStatement[112,119]
```

## prints {"mode":"beautify"}: code

```
export default class {
  method1() {}
}
```

## prints {"mode":"minify"}: code

```
export default class{method1(){}}
```

## prints {"mode":"copy"}: code

```
/**
 * this is anonymous class.
 */
export default class {
    /**
     * this is method1.
     */
    method1(){
    }
}

```
