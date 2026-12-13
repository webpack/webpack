## tokenizes: tokens

```
export[0,6] name[7,10] name[11,12] =[13,14] num[15,16] ;[16,17] export[18,24] const[25,30] name[31,32] =[33,34] ([35,36] )[36,37] =>[38,40] {[41,42] name[44,45] =[46,47] num[48,49] ;[49,50] }[51,52] ;[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ExportNamedDeclaration[0,17]
    declaration: VariableDeclaration[7,17] kind="let"
      declarations: VariableDeclarator[11,16]
        id: Identifier[11,12] name="b"
        init: Literal[15,16] value=1 raw="1"
  body[1]: ExportNamedDeclaration[18,53]
    declaration: VariableDeclaration[25,53] kind="const"
      declarations: VariableDeclarator[31,52]
        id: Identifier[31,32] name="f"
        init: ArrowFunctionExpression[35,52]
          body: BlockStatement[41,52]
            body: ExpressionStatement[44,50]
              expression: AssignmentExpression[44,49] operator="="
                left: Identifier[44,45] name="b"
                right: Literal[48,49] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
export let b = 1;
export const f =
  () => {
    b = 2;
  };
```

## prints {"mode":"minify"}: code

```
export let b=1;export const f=()=>{b=2};
```

## prints {"mode":"copy"}: code

```
export let b = 1;
export const f = () => {
	b = 2;
};

```
