## blanks: code

```
function last()       {}
;                        
```

## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[22,23] }[23,24] ;[25,26] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,24]
    id: Identifier[9,13] name="last"
    body: BlockStatement[22,24]
```

## prints {"mode":"beautify"}: code

```
function last() {}
```

## prints {"mode":"minify"}: code

```
function last(){}
```

## prints {"mode":"copy"}: code

```
function last()       {}
;                        
```
