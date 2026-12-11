## tokenizes: tokens

```
;[0,1] ;[1,2] ;[2,3] end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body[0]: EmptyStatement[0,1]
  body[1]: EmptyStatement[1,2]
  body[2]: EmptyStatement[2,3]
```

## prints {"mode":"copy"}: code

```
;;;
```
