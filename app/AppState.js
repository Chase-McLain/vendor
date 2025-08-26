import { food } from './models/vendorModel.js'
import { EventEmitter } from './utils/EventEmitter.js'
import { createObservableProxy } from './utils/ObservableProxy.js'





class ObservableAppState extends EventEmitter {

  foods = [
    new food('Rat', 10, 'https://images.unsplash.com/photo-1720002788226-2af251ce8ab6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
    new food('Hamster', 11, 'https://images.unsplash.com/photo-1721327900411-b315dce4388e?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
    new food('SmallBird', 7, 'https://images.unsplash.com/photo-1470116073782-48ae2ccd8ffd?q=80&w=1412&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
    new food('BigBird', 33, 'https://imgs.search.brave.com/g-FghDKJQ8lfvT-iPIfPtFUA-4f2Pk2miPeNW-q_Hkk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMud2lraWEubm9j/b29raWUubmV0L3Bf/Xy9pbWFnZXMvOS85/OC9TZXNhbWVfU3Ry/ZWV0X0ZvbGxvd19U/aGF0X0JpcmRfQmln/X0JpcmQuanBnL3Jl/dmlzaW9uL2xhdGVz/dC9zY2FsZS10by13/aWR0aC1kb3duLzI5/OT9jYj0yMDIwMDYy/MjE1NDg0MCZwYXRo/LXByZWZpeD1wcm90/YWdvbmlzdA'),
    new food('Rabbit', 2, 'https://images.unsplash.com/photo-1452857297128-d9c29adba80b?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
  ]


  cash = 0

}











export const AppState = createObservableProxy(new ObservableAppState())