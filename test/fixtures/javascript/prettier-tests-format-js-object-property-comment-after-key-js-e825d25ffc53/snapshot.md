## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] {[8,9] name[13,14] comment[15,28|17,26|15,17]/* :[28,29] ([30,31] )[31,32] =>[33,35] num[36,37] }[38,39] ;[39,40] name[42,45] name[46,47] =[48,49] {[50,51] string[55,58|56,57]="a" comment[59,72|61,70|59,61]/* :[72,73] ([74,75] )[75,76] =>[77,79] num[80,81] }[82,83] ;[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="let"
    declarations: VariableDeclarator[4,39]
      id: Identifier[4,5] name="a"
      init: ObjectExpression[8,39]
        properties: Property[13,37] kind="init"
          key: Identifier[13,14] name="a"
          value: ArrowFunctionExpression[30,37] expression
            body: Literal[36,37] value=1 raw="1"
  body[1]: VariableDeclaration[42,84] kind="let"
    declarations: VariableDeclarator[46,83]
      id: Identifier[46,47] name="b"
      init: ObjectExpression[50,83]
        properties: Property[55,81] kind="init"
          key: Literal[55,58] value="a" raw="\"a\""
          value: ArrowFunctionExpression[74,81] expression
            body: Literal[80,81] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let a = {
  a: () => 1,
};

let b = {
  a: () => 1,
};
```

## prints {"mode":"minify"}: code

```
let a={a:()=>1};let b={a:()=>1};
```

## prints {"mode":"copy"}: code

```
let a = {
   a /* comment */: () => 1
};

let b = {
   "a" /* comment */: () => 1
};

```
