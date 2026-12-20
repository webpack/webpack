## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,14] =[15,16] new[17,20] .[20,21] name[21,27] )[27,28] {[29,30] }[30,31] function[32,40] name[41,44] ([44,45] )[45,46] {[47,48] ([49,50] name[50,51] =[52,53] new[54,57] .[57,58] name[58,64] )[64,65] =>[66,68] {[69,70] }[70,71] }[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: FunctionDeclaration[0,31]
    id: Identifier[9,12] name="Foo"
    params: AssignmentPattern[13,27]
      left: Identifier[13,14] name="x"
      right: MetaProperty[17,27]
        meta: Identifier[17,20] name="new"
        property: Identifier[21,27] name="target"
    body: BlockStatement[29,31]
  body[1]: FunctionDeclaration[32,73]
    id: Identifier[41,44] name="Bar"
    body: BlockStatement[47,73]
      body: ExpressionStatement[49,71]
        expression: ArrowFunctionExpression[49,71]
          params: AssignmentPattern[50,64]
            left: Identifier[50,51] name="x"
            right: MetaProperty[54,64]
              meta: Identifier[54,57] name="new"
              property: Identifier[58,64] name="target"
          body: BlockStatement[69,71]
```

## prints {"mode":"beautify"}: code

```
function Foo(x = new.target) {}
function Bar() {
  (x = new.target) => {};
}
```

## prints {"mode":"minify"}: code

```
function Foo(x=new.target){}function Bar(){(x=new.target)=>{}}
```

## prints {"mode":"copy"}: code

```
function Foo(x = new.target) {}
function Bar() { (x = new.target) => {} }

```
