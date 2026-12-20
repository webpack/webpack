## tokenizes: tokens

```
name[0,3] name[4,7] =[8,9] ([10,11] )[11,12] =>[13,15] {[16,17] comment[22,28|24,28|22,24]// comment[33,39|35,39|33,35]// comment[44,52|46,52|44,46]// return[57,63] ([64,65] num[65,66] )[66,67] ;[67,68] }[69,70] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: VariableDeclaration[0,70] kind="let"
    declarations: VariableDeclarator[4,70]
      id: Identifier[4,7] name="fun"
      init: ArrowFunctionExpression[10,70]
        body: BlockStatement[16,70]
          body: ReturnStatement[57,68]
            argument: Literal[65,66] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let fun = () => 1;
```

## prints {"mode":"minify"}: code

```
let fun=()=>1;
```

## prints {"mode":"copy"}: code

```
let fun = () => {
    // one
    // two
    // three
    return (1);
}

```
