## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] name[11,16] ([16,17] [[17,18] ([18,19] name[19,20] )[20,21] =[22,23] [[24,25] ][25,26] ][26,27] )[27,28] )[28,29] =>[30,32] {[33,34] }[34,35] ;[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: ArrowFunctionExpression[0,35] async
      params: AssignmentPattern[7,28]
        left: Identifier[7,8] name="x"
        right: CallExpression[11,28]
          callee: Identifier[11,16] name="async"
          arguments: ArrayExpression[17,27]
            elements: AssignmentExpression[18,26] operator="="
              left: Identifier[19,20] name="f"
              right: ArrayExpression[24,26]
      body: BlockStatement[33,35]
```

## prints {"mode":"beautify"}: code

```
async (x = async([f = []])) => {};
```

## prints {"mode":"minify"}: code

```
async(x=async([f=[]]))=>{};
```

## prints {"mode":"copy"}: code

```
async (x = async([(f) = []])) => {};

```
