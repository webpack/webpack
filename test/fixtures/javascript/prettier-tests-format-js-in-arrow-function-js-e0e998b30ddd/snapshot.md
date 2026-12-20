## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[13,15] [[16,17] ][17,18] .[18,19] name[19,27] ([27,28] true[28,32] )[32,33] ||[34,36] string[37,49|38,48]="ontouchend" in[50,52] name[53,61] const[63,68] name[69,70] =[71,72] ([73,74] )[74,75] =>[76,78] [[79,80] ][80,81] in[82,84] name[85,86] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body[0]: VariableDeclaration[0,61] kind="const"
    declarations: VariableDeclarator[6,61]
      id: Identifier[6,7] name="x"
      init: ArrowFunctionExpression[10,61] expression
        body: LogicalExpression[16,61] operator="||"
          left: CallExpression[16,33]
            callee: MemberExpression[16,27]
              object: ArrayExpression[16,18]
              property: Identifier[19,27] name="includes"
            arguments: Literal[28,32] value=true raw="true"
          right: BinaryExpression[37,61] operator="in"
            left: Literal[37,49] value="ontouchend" raw="\"ontouchend\""
            right: Identifier[53,61] name="document"
  body[1]: VariableDeclaration[63,86] kind="const"
    declarations: VariableDeclarator[69,86]
      id: Identifier[69,70] name="y"
      init: ArrowFunctionExpression[73,86] expression
        body: BinaryExpression[79,86] operator="in"
          left: ArrayExpression[79,81]
          right: Identifier[85,86] name="x"
```

## prints {"mode":"beautify"}: code

```
const x = () => [].includes(true) || "ontouchend" in document;

const y = () => [] in x;
```

## prints {"mode":"minify"}: code

```
const x=()=>[].includes(true)||"ontouchend"in document;const y=()=>[]in x;
```

## prints {"mode":"copy"}: code

```
const x = () => [].includes(true) || "ontouchend" in document

const y = () => [] in x

```
