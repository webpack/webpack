## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[16,18] ([19,20] name[20,21] )[21,22] try[23,26] {[27,28] return[31,37] name[38,39] ([39,40] )[40,41] ;[41,42] }[44,45] catch[46,51] {[52,53] name[56,57] ;[57,58] }[60,61] finally[62,69] {[70,71] name[74,75] ;[75,76] }[78,79] else[80,84] throw[85,90] name[91,92] ([92,93] )[93,94] ;[94,95] }[96,97] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body: FunctionDeclaration[0,97]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,97]
      body: IfStatement[16,95]
        test: Identifier[20,21] name="a"
        consequent: TryStatement[23,79]
          block: BlockStatement[27,45]
            body: ReturnStatement[31,42]
              argument: CallExpression[38,41]
                callee: Identifier[38,39] name="g"
          handler: CatchClause[46,61]
            body: BlockStatement[52,61]
              body: ExpressionStatement[56,58]
                expression: Identifier[56,57] name="d"
          finalizer: BlockStatement[70,79]
            body: ExpressionStatement[74,76]
              expression: Identifier[74,75] name="d"
        alternate: ThrowStatement[85,95]
          argument: CallExpression[91,94]
            callee: Identifier[91,92] name="i"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (a) try {
    return g();
  } catch {
    d;
  } finally {
    d;
  } else throw i();
}
```

## prints {"mode":"minify"}: code

```
function f(){if(a)try{return g()}catch{d}finally{d}else throw i()}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"ecma":2020}: code

```
function f(){if(a)try{return g()}catch{d}finally{d}else throw i()}
```

## prints {"mode":"copy"}: code

```
function f() {
	if (a) try {
		return g();
	} catch {
		d;
	} finally {
		d;
	} else throw i();
}

```
