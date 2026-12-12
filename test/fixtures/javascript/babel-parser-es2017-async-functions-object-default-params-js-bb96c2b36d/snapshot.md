## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,15] ([16,17] {[17,18] name[18,21] =[22,23] string[24,29|25,28]="bar" }[29,30] )[30,31] =>[32,34] {[35,36] }[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: VariableDeclaration[0,37] kind="const"
    declarations: VariableDeclarator[6,37]
      id: Identifier[6,7] name="b"
      init: ArrowFunctionExpression[10,37] async
        params: ObjectPattern[17,30]
          properties: Property[18,29] shorthand kind="init"
            key: Identifier[18,21] name="bar"
            value: AssignmentPattern[18,29]
              left: Identifier[18,21] name="bar"
              right: Literal[24,29] value="bar" raw="\"bar\""
        body: BlockStatement[35,37]
```

## prints {"mode":"beautify"}: code

```
const b = async ({ bar = "bar" }) => {};
```

## prints {"mode":"minify"}: code

```
const b=async({bar="bar"})=>{};
```

## prints {"mode":"copy"}: code

```
const b = async ({bar = "bar"}) => {}

```
