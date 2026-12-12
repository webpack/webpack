## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] for[13,16] ([16,17] ;[17,18] num[18,19] ;[19,20] )[20,21] try[21,24] {[24,25] }[25,26] catch[26,31] ([31,32] name[32,33] )[33,34] {[34,35] var[35,38] name[39,40] =[40,41] num[41,42] }[42,43] return[43,49] name[50,51] }[51,52] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,52]
      body[0]: ForStatement[13,43]
        test: Literal[18,19] value=0 raw="0"
        body: TryStatement[21,43]
          block: BlockStatement[24,26]
          handler: CatchClause[26,43]
            param: Identifier[32,33] name="e"
            body: BlockStatement[34,43]
              body: VariableDeclaration[35,42] kind="var"
                declarations: VariableDeclarator[39,42]
                  id: Identifier[39,40] name="e"
                  init: Literal[41,42] value=1 raw="1"
      body[1]: ReturnStatement[43,51]
        argument: Identifier[50,51] name="e"
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (;0;) try {} catch (e) {
    var e = 1;
  }
  return e;
}
```

## prints {"mode":"minify"}: code

```
function f(){for(;0;)try{}catch(e){var e=1}return e}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){var e;return e}
```

## prints {"mode":"copy"}: code

```
function f(){for(;0;)try{}catch(e){var e=1}return e}

```
