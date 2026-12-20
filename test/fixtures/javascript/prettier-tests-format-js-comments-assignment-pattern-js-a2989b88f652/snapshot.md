## tokenizes: tokens

```
const[0,5] {[6,7] name[8,9] comment[10,23|12,21|10,12]/* =[24,25] num[26,27] }[28,29] =[30,31] name[32,33] ;[33,34] const[36,41] {[42,43] name[44,45] =[46,47] num[48,49] comment[50,63|52,61|50,52]/* }[64,65] =[66,67] name[68,69] ;[69,70] name[72,75] {[76,77] name[77,78] comment[79,88|81,88|79,81]// =[89,90] name[91,92] }[92,93] =[94,95] name[96,97] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: VariableDeclaration[0,34] kind="const"
    declarations: VariableDeclarator[6,33]
      id: ObjectPattern[6,29]
        properties: Property[8,27] shorthand kind="init"
          key: Identifier[8,9] name="a"
          value: AssignmentPattern[8,27]
            left: Identifier[8,9] name="a"
            right: Literal[26,27] value=1 raw="1"
      init: Identifier[32,33] name="b"
  body[1]: VariableDeclaration[36,70] kind="const"
    declarations: VariableDeclarator[42,69]
      id: ObjectPattern[42,65]
        properties: Property[44,49] shorthand kind="init"
          key: Identifier[44,45] name="c"
          value: AssignmentPattern[44,49]
            left: Identifier[44,45] name="c"
            right: Literal[48,49] value=1 raw="1"
      init: Identifier[68,69] name="d"
  body[2]: VariableDeclaration[72,97] kind="let"
    declarations: VariableDeclarator[76,97]
      id: ObjectPattern[76,93]
        properties: Property[77,92] shorthand kind="init"
          key: Identifier[77,78] name="d"
          value: AssignmentPattern[77,92]
            left: Identifier[77,78] name="d"
            right: Identifier[91,92] name="b"
      init: Identifier[96,97] name="c"
```

## prints {"mode":"beautify"}: code

```
const { a = 1 } = b;

const { c = 1 } = d;

let { d = b } = c;
```

## prints {"mode":"minify"}: code

```
const{a=1}=b;const{c=1}=d;let{d=b}=c;
```

## prints {"mode":"copy"}: code

```
const { a /* comment */ = 1 } = b;

const { c = 1 /* comment */ } = d;

let {d //comment
= b} = c

```
